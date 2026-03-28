@echo off
echo ================================================
echo  SQL Server SQLEXPRESS Connection Fixer
echo  RIGHT-CLICK this file and "Run as administrator"
echo ================================================
echo.

echo [1] Starting SQL Server Browser (needed for named instances)...
sc config SQLBrowser start= auto
net start SQLBrowser
echo.

echo [2] Enabling TCP/IP on SQLEXPRESS...
powershell -Command "
  \$wmi = [System.Reflection.Assembly]::LoadWithPartialName('Microsoft.SqlServer.SqlWmiManagement');
  \$mc  = New-Object Microsoft.SqlServer.Management.Smo.Wmi.ManagedComputer;
  \$tcp = \$mc.ServerInstances['SQLEXPRESS'].ServerProtocols['Tcp'];
  \$tcp.IsEnabled = \$true;
  \$tcp.Alter();
  Write-Host 'TCP/IP enabled via WMI'
" 2>nul
echo.

echo [3] Enabling Named Pipes on SQLEXPRESS...
powershell -Command "
  \$mc  = New-Object Microsoft.SqlServer.Management.Smo.Wmi.ManagedComputer;
  \$np  = \$mc.ServerInstances['SQLEXPRESS'].ServerProtocols['Np'];
  \$np.IsEnabled = \$true;
  \$np.Alter();
  Write-Host 'Named Pipes enabled via WMI'
" 2>nul
echo.

echo [4] Restarting SQL Server SQLEXPRESS service...
net stop MSSQL$SQLEXPRESS
net start MSSQL$SQLEXPRESS
echo.

echo [5] Restarting SQL Server Browser...
net stop SQLBrowser
net start SQLBrowser
echo.

echo [6] Checking TCP port in use by SQLEXPRESS...
netstat -ano | findstr ":1433"
netstat -ano | findstr ":1434"
echo.

echo [7] Testing connection with sqlcmd...
sqlcmd -S localhost\SQLEXPRESS -E -Q "SELECT 'OK' AS Status, @@SERVERNAME AS Server" 2>&1
echo.

echo [8] Also trying direct port...
sqlcmd -S localhost,1433 -E -Q "SELECT 'OK port 1433'" 2>&1
echo.

echo ================================================
echo  Done! Now run: npm run dev  in the server folder
echo ================================================
pause
