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
                dir('vite2') {
                    bat 'docker build --no-cache -t vite-app .'
                }
            }
        }

        stage('Run Container') {
            steps {
                bat '''
                docker rm -f vite-container || exit 0
                docker run -d -p 5173:5173 --name vite-container vite-app
                '''
            }
        }
    }
}
