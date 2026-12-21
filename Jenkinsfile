pipeline {
    agent any

    environment {
        GIT_CRED        = 'github-cred'
        DOCKER_CRED     = 'dockerhub-cred'
        KUBECONFIG_CRED = 'kubeconfig-cred'

        REPO_URL        = 'https://github.com/Nikhil-Repale/portfolio.git'
        BRANCH          = 'main'

        DOCKER_USER     = 'nikhil2202'
        IMAGE_NAME      = 'portfolio'
        K8S_NAMESPACE   = 'portfolio'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout([
                    $class: 'GitSCM',
                    branches: [[name: "*/${BRANCH}"]],
                    userRemoteConfigs: [[
                        url: "${REPO_URL}",
                        credentialsId: GIT_CRED
                    ]]
                ])
                script {
                    env.SHORT_SHA = sh(script: "git rev-parse --short HEAD", returnStdout: true).trim()
                    env.IMAGE_TAG = "${env.SHORT_SHA}-${env.BUILD_NUMBER}"
                }
            }
        }

        stage('Test & Build') {
            steps {
                sh '''
                    npm ci
                    npm run typecheck
                    npm run lint
                    npm test
                '''
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build --build-arg VITE_BASE_PATH=/ -t ${DOCKER_USER}/${IMAGE_NAME}:${IMAGE_TAG} .
                '''
            }
        }

        stage('Trivy Vulnerability Scan') {
            steps {
                sh '''
                    trivy image --exit-code 0 --severity HIGH,CRITICAL --no-progress ${DOCKER_USER}/${IMAGE_NAME}:${IMAGE_TAG}
                '''
            }
        }

        stage('Push Image') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: DOCKER_CRED,
                    usernameVariable: 'DUSER',
                    passwordVariable: 'DPASS'
                )]) {
                    sh '''
                        echo "$DPASS" | docker login -u "$DUSER" --password-stdin
                        docker push ${DOCKER_USER}/${IMAGE_NAME}:${IMAGE_TAG}
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withCredentials([file(credentialsId: KUBECONFIG_CRED, variable: 'KUBECONFIG')]) {
                    sh '''
                        kubectl apply -f infrastructure/kubernetes/deployment.yaml
                        kubectl -n ${K8S_NAMESPACE} set image deployment/portfolio-deployment \
                            portfolio=${DOCKER_USER}/${IMAGE_NAME}:${IMAGE_TAG}
                        kubectl -n ${K8S_NAMESPACE} rollout status deployment/portfolio-deployment --timeout=120s
                    '''
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}
