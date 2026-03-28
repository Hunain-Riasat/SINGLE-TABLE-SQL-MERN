-- ============================================================
--  Run this in SSMS to create a SQL Server login for Node.js
--  Execute on: localhost\SQLEXPRESS
-- ============================================================

USE master;
GO

-- Create SQL Server login (username + password, no Windows needed)
IF NOT EXISTS (SELECT * FROM sys.server_principals WHERE name = 'studentdb_user')
BEGIN
    CREATE LOGIN studentdb_user
        WITH PASSWORD    = 'StudentDB@2024!',
             CHECK_POLICY = OFF,
             CHECK_EXPIRATION = OFF;
    PRINT 'Login created: studentdb_user';
END
ELSE
    PRINT 'Login already exists.';
GO

-- Give it access to hunaindb
USE hunaindb;
GO

IF NOT EXISTS (SELECT * FROM sys.database_principals WHERE name = 'studentdb_user')
BEGIN
    CREATE USER studentdb_user FOR LOGIN studentdb_user;
    PRINT 'User created in hunaindb';
END
GO

-- Grant full permissions
ALTER ROLE db_datareader ADD MEMBER studentdb_user;
ALTER ROLE db_datawriter ADD MEMBER studentdb_user;
GRANT EXECUTE TO studentdb_user;
PRINT 'Permissions granted.';
GO

-- Also make sure SQL Server Authentication is enabled on the instance
EXEC sp_configure 'show advanced options', 1; RECONFIGURE;
PRINT 'SQL Server Authentication mode — verify manually in SSMS:';
PRINT 'Right-click server > Properties > Security > SQL Server and Windows Authentication mode';
GO
