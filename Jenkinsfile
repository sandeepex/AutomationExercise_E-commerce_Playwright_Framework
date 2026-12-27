pipeline {
  agent any
  parameters {
    choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit'], description: 'Playwright browser')
    choice(name: 'ENVIRONMENT', choices: ['qa', 'staging', 'production'], description: 'Target environment')
    choice(name: 'TEST_SUITE', choices: ['all', 'api', 'ui', 'e2e', 'smoke', 'regression'], description: 'Test suite')
  }
  environment {
    CI = 'true'
    BASE_URL = 'https://automationexercise.com'
    API_BASE_URL = 'https://automationexercise.com'
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Install Node Dependencies') {
      steps { sh 'npm ci' }
    }
    stage('Install Playwright') {
      steps { sh 'npx playwright install --with-deps' }
    }
    stage('Compile') {
      steps { sh 'npm run compile' }
    }
    stage('Run API Tests') {
      when { expression { return params.TEST_SUITE in ['all', 'api', 'smoke', 'regression'] } }
      steps {
        withCredentials([usernamePassword(credentialsId: 'automation-exercise-credentials', usernameVariable: 'TEST_USERNAME', passwordVariable: 'TEST_PASSWORD')]) {
          sh 'npm run test:api'
        }
      }
    }
    stage('Run UI Tests') {
      when { expression { return params.TEST_SUITE in ['all', 'ui', 'smoke', 'regression'] } }
      steps {
        withCredentials([usernamePassword(credentialsId: 'automation-exercise-credentials', usernameVariable: 'TEST_USERNAME', passwordVariable: 'TEST_PASSWORD')]) {
          sh 'npm run test:ui'
        }
      }
    }
    stage('Run E2E Tests') {
      when { expression { return params.TEST_SUITE in ['all', 'e2e'] } }
      steps {
        withCredentials([usernamePassword(credentialsId: 'automation-exercise-credentials', usernameVariable: 'TEST_USERNAME', passwordVariable: 'TEST_PASSWORD')]) {
          sh 'npm run test:e2e'
        }
      }
    }
  }
  post {
    always {
      sh 'npm run report:allure || true'
      sh 'npm run summary || true'
      archiveArtifacts artifacts: 'reports/screenshots/**,reports/videos/**,reports/traces/**,logs/**,reports/html-report/**,reports/allure-report/**,reports/execution-summary/**', allowEmptyArchive: true
      publishHTML([allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true, reportDir: 'reports/html-report', reportFiles: 'index.html', reportName: 'Playwright HTML Report'])
      allure includeProperties: false, jdk: '', results: [[path: 'reports/allure-results']]
    }
  }
}
