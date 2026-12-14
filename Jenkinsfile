pipeline {
    agent any

    environment {
        DOCKER_HOST = 'tcp://jenkins-docker:2375'
        IMAGE_NAME = 'jenkins-cicd-task'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t jenkins-cicd-task:latest .'
            }
        }

        stage('Test') {
            steps {
                echo 'Running application tests...'
                sh 'docker run --rm -v "$WORKSPACE:/app" -w /app node:20-alpine npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                sh 'docker rm -f jenkins-cicd-app || true'
                sh 'docker run -d --name jenkins-cicd-app -p 3000:3000 jenkins-cicd-task:latest'
            }
        }

        stage('Verify') {
            steps {
                echo 'Verifying deployment...'
                sh 'sleep 3'
                sh 'docker run --rm --network host curlimages/curl:latest -fsS http://localhost:3000'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }
        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }
    }
}
