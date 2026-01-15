# PowerShell script to start the travel agency website
Write-Host "Starting Sri Lanka Travel Agency Website..." -ForegroundColor Green
Write-Host "Navigating to project directory..." -ForegroundColor Yellow

# Set location to the project directory
Set-Location -Path "C:\Users\foxme\OneDrive\Desktop\Ember Routes\travel-agency-website"

Write-Host "Starting development server..." -ForegroundColor Green
npm start

Write-Host "Your website should open at http://localhost:3000" -ForegroundColor Cyan