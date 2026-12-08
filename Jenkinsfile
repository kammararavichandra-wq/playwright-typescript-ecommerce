pipeline {
    agent any

    parameters {
        choice(name: 'SUITE', choices: ['all', 'smoke', 'regression', 'api'], description: 'Which tests to run')
    }

    stages {
        stage('Install') {
            steps {
                sh 'npm install'
                sh 'npx playwright install --with-deps chromium firefox'
            }
        }
        stage('Test') {
            steps {
                script {
                    def cmd = [
                        all       : 'npx playwright test',
                        smoke     : 'npx playwright test --grep @smoke',
                        regression: 'npx playwright test --grep @regression',
                        api       : 'npx playwright test --project=api'
                    ][params.SUITE]
                    sh cmd
                }
            }
        }
    }

    post {
        always {
            junit 'test-results/junit-results.xml'
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
        }
    }
}
