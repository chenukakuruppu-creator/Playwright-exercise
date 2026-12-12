pipeline {
    agent any

    options {
        timeout(time: 30, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
        BASE_URL = 'https://www.saucedemo.com'
        STD_USER = 'standard_user'
        STD_PASSWORD = 'secret_sauce'
        LOCKED_USER = 'locked_out_user'
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    stages {
        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Chromium') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright tests') {
            steps {
                bat 'npx playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}