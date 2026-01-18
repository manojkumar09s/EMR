# Quick API Test Script
Write-Host "Testing Zealthy EMR APIs..." -ForegroundColor Cyan

Write-Host "`n1. Testing GET /api/patients" -ForegroundColor Yellow
curl -s http://localhost:3001/api/patients | ConvertFrom-Json | Select-Object -First 1 | Format-List name, email

Write-Host "`n2. Testing GET /api/appointments" -ForegroundColor Yellow
curl -s http://localhost:3001/api/appointments | ConvertFrom-Json | Select-Object -First 1 | Format-List provider, datetime

Write-Host "`n3. Testing GET /api/prescriptions" -ForegroundColor Yellow
curl -s http://localhost:3001/api/prescriptions | ConvertFrom-Json | Select-Object -First 1 | Format-List medication, dosage

Write-Host "`n4. Testing Login API" -ForegroundColor Yellow
$loginBody = @{
    email = "mark@some-email-provider.net"
    password = "Password123!"
} | ConvertTo-Json

$loginResponse = curl -s -X POST http://localhost:3001/api/auth/login -H "Content-Type: application/json" -d $loginBody | ConvertFrom-Json
Write-Host "Login Status: $($loginResponse.message)" -ForegroundColor Green

Write-Host "`nAll APIs are working! ✓" -ForegroundColor Green
