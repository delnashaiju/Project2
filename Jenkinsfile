pipeline {
    agent any

    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('project4') {
                    bat 'docker build --no-cache -t vite-app .'
                }
            }
        }

        stage('Run Container') {
            steps {
                bat '''
                docker rm -f vite-container || exit 0
                docker run -d -p 8081:80 --name vite-container vite-app
                '''
            }
        }
    }
}
