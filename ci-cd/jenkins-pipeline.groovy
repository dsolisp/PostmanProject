/**
 * Jenkins Pipeline for API Testing with Newman
 * 
 * Prerequisites:
 * - Node.js installed on Jenkins agent
 * - Newman installed globally: npm install -g newman
 * - HTML Publisher plugin for reports
 */

pipeline {
    agent any
    
    environment {
        COLLECTION_PATH = 'collections/01-beginner/Module-01-API-Fundamentals.postman_collection.json'
        REPORTS_DIR = 'reports'
        NODE_VERSION = '18'
    }
    
    options {
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timestamps()
    }
    
    parameters {
        choice(
            name: 'ENVIRONMENT',
            choices: ['development', 'staging', 'production'],
            description: 'Select target environment'
        )
        booleanParam(
            name: 'RUN_ALL_COLLECTIONS',
            defaultValue: false,
            description: 'Run all test collections'
        )
    }
    
    stages {
        stage('Setup') {
            steps {
                script {
                    echo "Setting up test environment..."
                    sh 'mkdir -p ${REPORTS_DIR}'
                }
            }
        }
        
        stage('Install Dependencies') {
            steps {
                script {
                    echo "Installing Newman and reporters..."
                    sh '''
                        npm install -g newman
                        npm install -g newman-reporter-htmlextra
                        npm install -g newman-reporter-junitfull
                    '''
                }
            }
        }
        
        stage('Run API Tests') {
            steps {
                script {
                    echo "Running API tests against ${params.ENVIRONMENT}..."
                    
                    def baseUrl = getBaseUrl(params.ENVIRONMENT)
                    
                    sh """
                        newman run ${COLLECTION_PATH} \
                            --env-var "baseUrl=${baseUrl}" \
                            --reporters cli,htmlextra,junitfull \
                            --reporter-htmlextra-export ${REPORTS_DIR}/api-report.html \
                            --reporter-junitfull-export ${REPORTS_DIR}/junit-results.xml \
                            --color on
                    """
                }
            }
        }
        
        stage('Run All Collections') {
            when {
                expression { params.RUN_ALL_COLLECTIONS == true }
            }
            steps {
                script {
                    echo "Running all test collections..."
                    
                    def collections = findFiles(glob: 'collections/**/*.json')
                    
                    collections.each { collection ->
                        echo "Running: ${collection.path}"
                        sh """
                            newman run ${collection.path} \
                                --reporters cli \
                                --color on || true
                        """
                    }
                }
            }
        }
    }
    
    post {
        always {
            // Publish HTML Report
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: "${REPORTS_DIR}",
                reportFiles: 'api-report.html',
                reportName: 'API Test Report'
            ])
            
            // Publish JUnit Results
            junit allowEmptyResults: true, testResults: "${REPORTS_DIR}/junit-results.xml"
            
            // Archive artifacts
            archiveArtifacts artifacts: "${REPORTS_DIR}/**/*", allowEmptyArchive: true
        }
        
        success {
            echo 'API tests passed successfully!'
            // Optional: Send success notification
            // slackSend(color: 'good', message: "API Tests Passed: ${env.JOB_NAME} #${env.BUILD_NUMBER}")
        }
        
        failure {
            echo 'API tests failed!'
            // Optional: Send failure notification
            // slackSend(color: 'danger', message: "API Tests Failed: ${env.JOB_NAME} #${env.BUILD_NUMBER}")
        }
        
        cleanup {
            cleanWs()
        }
    }
}

// Helper function to get base URL for environment
def getBaseUrl(environment) {
    switch(environment) {
        case 'development':
            return 'https://dev-api.example.com'
        case 'staging':
            return 'https://staging-api.example.com'
        case 'production':
            return 'https://api.example.com'
        default:
            return 'https://dev-api.example.com'
    }
}

