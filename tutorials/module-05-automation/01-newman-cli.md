# 📚 Newman CLI: Command-Line Collection Runner

## Learning Objectives
- Install and configure Newman
- Run collections from CLI
- Generate test reports
- Integrate with CI/CD

---

## 🎯 What is Newman?

Newman is the command-line companion for Postman. It allows you to:
- Run collections without the Postman app
- Integrate API tests in CI/CD pipelines
- Generate HTML/JSON/JUnit reports
- Run tests on servers without GUI

---

## ⚙️ Installation

### Prerequisites
- Node.js (v14+)
- npm

### Install Newman
```bash
# Global installation
npm install -g newman

# Verify installation
newman --version
```

### Install Report Generators
```bash
# HTML reports
npm install -g newman-reporter-htmlextra

# JUnit (for CI/CD)
npm install -g newman-reporter-junitfull
```

---

## 🚀 Basic Usage

### Run a Collection
```bash
# Local file
newman run collection.json

# From URL
newman run https://api.postman.com/collections/123

# With environment
newman run collection.json -e environment.json
```

### Common Options
```bash
newman run collection.json \
  --environment env.json \
  --iteration-count 3 \
  --delay-request 100 \
  --timeout-request 5000 \
  --bail
```

---

## 📊 Generating Reports

### HTML Report
```bash
newman run collection.json \
  -r htmlextra \
  --reporter-htmlextra-export ./reports/report.html
```

### Multiple Reporters
```bash
newman run collection.json \
  -r cli,htmlextra,junit \
  --reporter-htmlextra-export ./reports/report.html \
  --reporter-junit-export ./reports/junit.xml
```

### CLI Output Options
```bash
# Minimal output
newman run collection.json --reporter-cli-no-assertions

# Show only failures
newman run collection.json --reporter-cli-no-success-assertions
```

---

## 🔧 Advanced Options

### Data Files (Data-Driven Testing)
```bash
newman run collection.json -d testdata.json
newman run collection.json -d testdata.csv
```

### Global Variables
```bash
newman run collection.json \
  --global-var "apiKey=abc123" \
  --global-var "baseUrl=https://api.example.com"
```

### Folder Execution
```bash
# Run specific folder
newman run collection.json --folder "Authentication Tests"
```

---

## 🔄 CI/CD Integration

### GitHub Actions
```yaml
name: API Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install Newman
        run: |
          npm install -g newman
          npm install -g newman-reporter-htmlextra
      
      - name: Run API Tests
        run: |
          newman run collections/api-tests.json \
            -e environments/staging.json \
            -r cli,htmlextra \
            --reporter-htmlextra-export reports/report.html
      
      - name: Upload Report
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: api-test-report
          path: reports/
```

### Jenkins Pipeline
```groovy
pipeline {
    agent any
    
    stages {
        stage('API Tests') {
            steps {
                sh '''
                    newman run collections/api-tests.json \
                        -e environments/staging.json \
                        -r cli,junit \
                        --reporter-junit-export results.xml
                '''
            }
        }
    }
    
    post {
        always {
            junit 'results.xml'
        }
    }
}
```

---

## 📈 Exit Codes

| Code | Meaning |
|------|---------|
| 0 | All tests passed |
| 1 | Test failures |

Use exit codes in CI to fail builds:
```bash
newman run collection.json || exit 1
```

---

## 🛑 Handling Failures

### Bail on First Failure
```bash
newman run collection.json --bail
```

### Continue on Error
```bash
newman run collection.json --suppress-exit-code
```

---

## ➡️ Next Lesson
[Lesson 2: Data-Driven Testing](./02-data-driven-testing.md)

