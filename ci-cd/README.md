# 🔄 CI/CD Integration Guide

## Running Postman Tests in CI/CD Pipelines

This guide covers integrating Postman API tests into your CI/CD workflows.

---

## 📦 Prerequisites

### Install Newman
```bash
# Global installation
npm install -g newman

# With reporters
npm install -g newman-reporter-htmlextra
npm install -g newman-reporter-junitfull
```

---

## 🚀 Basic Newman Commands

### Run a Collection
```bash
newman run collection.json
```

### With Environment
```bash
newman run collection.json -e environment.json
```

### With Data File
```bash
newman run collection.json -d testdata.csv
```

### With Variables
```bash
newman run collection.json --env-var "baseUrl=https://api.example.com"
```

### Generate Reports
```bash
newman run collection.json \
  --reporters cli,htmlextra,junitfull \
  --reporter-htmlextra-export report.html \
  --reporter-junitfull-export junit.xml
```

---

## 📁 Files in This Directory

| File | Description |
|------|-------------|
| `github-actions-example.yml` | GitHub Actions workflow template |
| `jenkins-pipeline.groovy` | Jenkins declarative pipeline |

---

## 🔧 GitHub Actions Setup

1. Copy `github-actions-example.yml` to `.github/workflows/api-tests.yml`
2. Commit and push to your repository
3. Tests will run on push, PR, and daily schedule

### Key Features:
- Runs on push and pull requests
- Generates HTML and JUnit reports
- Uploads artifacts for review
- Optional Slack notifications

---

## 🔧 Jenkins Setup

1. Create a new Pipeline job
2. Point to your repository
3. Set Jenkinsfile path to `ci-cd/jenkins-pipeline.groovy`

### Key Features:
- Environment selection (dev/staging/prod)
- HTML report publishing
- JUnit test results
- Parameterized builds

---

## 📊 Report Types

### HTML Report (htmlextra)
- Visual, interactive report
- Request/response details
- Charts and statistics
- Best for human review

### JUnit Report
- XML format
- CI/CD integration
- Test result tracking
- Best for automation

---

## 🔐 Handling Secrets

### GitHub Actions
```yaml
- name: Run Tests
  run: |
    newman run collection.json \
      --env-var "apiKey=${{ secrets.API_KEY }}"
```

### Jenkins
```groovy
withCredentials([string(credentialsId: 'api-key', variable: 'API_KEY')]) {
    sh "newman run collection.json --env-var 'apiKey=${API_KEY}'"
}
```

---

## 📈 Best Practices

1. **Separate environments** - Use different env files for dev/staging/prod
2. **Fail fast** - Stop pipeline on critical test failures
3. **Archive reports** - Keep reports for debugging
4. **Notify on failure** - Alert team when tests fail
5. **Run on schedule** - Catch issues early with scheduled runs
6. **Version control** - Keep collections in source control
7. **Use data files** - Externalize test data for flexibility

---

## 🔗 Useful Links

- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Jenkins Pipeline](https://www.jenkins.io/doc/book/pipeline/)

