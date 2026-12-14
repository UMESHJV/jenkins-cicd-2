
pipeline {
    agent any

    environment {
        DOCKER_HOST = 'tcp://jenkins-docker:2375'
        IMAGE_NAME = 'jenkins-cicd-task'
        APP_CONTAINER = 'jenkins-cicd-app'
        APP_NETWORK = 'app-network'
    }

    stages {

        // Stage 1: Build Docker Image
        stage('Build') {
            steps {
                echo 'Building Docker image...'

                sh 'docker build -t ${IMAGE_NAME}:latest .'
            }
        }

        // Stage 2: Test Application
        stage('Test') {
            steps {
                echo 'Running application tests...'

                sh 'docker run --rm ${IMAGE_NAME}:latest npm test'
            }
        }

        // Stage 3: Deploy Application
        stage('Deploy') {
            steps {
                echo 'Deploying application...'

                // Create Docker network if it does not exist
                sh 'docker network create ${APP_NETWORK} || true'

                // Remove previous application container
                sh 'docker rm -f ${APP_CONTAINER} || true'

                // Start application container
                sh 'docker run -d --name ${APP_CONTAINER} --network ${APP_NETWORK} -p 3000:3000 ${IMAGE_NAME}:latest'
            }
        }

        // Stage 4: Verify Deployment
        stage('Verify') {
            steps {
                echo 'Verifying application deployment...'

                sh 'sleep 3'

                // Check application response
                sh 'docker run --rm --network ${APP_NETWORK} curlimages/curl:latest -fsS http://${APP_CONTAINER}:3000'
            }
        }
    }

    // Post-build actions
    post {
        success {
            echo 'SUCCESS: Jenkins CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'FAILURE: Jenkins CI/CD Pipeline failed. Check Console Output.'
        }

        always {
            echo 'Jenkins pipeline execution finished.'
        }
    }
}
