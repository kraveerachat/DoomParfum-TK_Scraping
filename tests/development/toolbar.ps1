$ErrorActionPreference = 'Stop'
$profilePath = [Environment]::GetEnvironmentVariable('TKS_S3_TEST_PROFILE')
$windowNeedle = [Environment]::GetEnvironmentVariable('TKS_S3_TEST_WINDOW')
if ($windowNeedle -notmatch '^TKS-S3-[a-f0-9-]{36}$') { throw 'The test window marker is invalid.' }
$absoluteProfile = (Resolve-Path -LiteralPath $profilePath).Path
$expectedRoot = (Resolve-Path -LiteralPath '.runtime/synthetic-development').Path
if (-not $absoluteProfile.StartsWith($expectedRoot + '\', [StringComparison]::OrdinalIgnoreCase) -or
    (Split-Path $absoluteProfile -Leaf) -ne 'chrome-profile') { throw 'The Chrome profile is outside this test run.' }

Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class FixtureToolbarTestWindow {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hwnd);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr hwnd, StringBuilder value, int capacity);
}
"@
$processes = @(Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe' OR Name = 'chromium.exe'" | Where-Object {
    $_.CommandLine -and $_.CommandLine.Contains($absoluteProfile) -and
    $_.CommandLine.Contains('--user-data-dir=') -and -not $_.CommandLine.Contains('--type=')
})
if ($processes.Count -ne 1) { throw 'Could not uniquely verify the launched Chromium process.' }
$browserId = [uint32]$processes[0].ProcessId
$browser = Get-Process -Id $browserId
$window = $browser.MainWindowHandle
if ($window -eq [IntPtr]::Zero) { throw 'No Chromium test window handle.' }
$windowTitle = [Text.StringBuilder]::new(512)
[void][FixtureToolbarTestWindow]::GetWindowText($window, $windowTitle, $windowTitle.Capacity)
if (-not $windowTitle.ToString().Contains($windowNeedle)) { throw 'The active source tab is not the expected fixture.' }
[uint32]$processCheck = 0
[void][FixtureToolbarTestWindow]::GetWindowThreadProcessId($window, [ref]$processCheck)
if ($processCheck -ne $browserId) { throw 'Chromium fixture window PID changed.' }
if ([FixtureToolbarTestWindow]::GetForegroundWindow() -ne $window) {
    [void][FixtureToolbarTestWindow]::SetForegroundWindow($window)
}
if ([FixtureToolbarTestWindow]::GetForegroundWindow() -ne $window) { throw 'Could not focus the exact disposable Chromium window.' }
(New-Object -ComObject WScript.Shell).SendKeys('%+y', $true)
