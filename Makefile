
#!make
ifneq ("$(wildcard .env)","")
   include .env
   export $(shell sed 's/=.*//' .env)
endif

BUILD ?= local
ENV = dev
VERSION = $$(git describe --tags --always --dirty)
REGISTER = registry.gitlab.com
PROJECT_NAME = sciarticlewebfrontend/sciarticle_front
SHELL := /bin/bash


build-env:
	@rm -f .env;
	@touch .env;
	@if [[ "${BUILD}" == "local" ]]; then \
		echo VITE_BASE_API_URL=${VITE_BASE_API_URL} >> .env; \
	fi
	@if [[ "${BUILD}" == "develop" ]] || [[ "${BUILD}" == "stable" ]];then \
		echo VITE_BASE_API_URL=${VITE_BASE_API_URL} >> .env; \
	fi
	@if [[ "${BUILD}" == "production" ]]; then \
		echo VITE_BASE_API_URL=${VITE_BASE_API_URL_PROD} >> .env; \
	fi

build:
	@if [[ "${BUILD}" == "stable" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml build \
		--build-arg REGISTER=${REGISTER} \
		--build-arg PROJECT_NAME=${PROJECT_NAME} \
		--build-arg VERSION=${VERSION};\
	fi
	@if [[ "${BUILD}" == "develop" ]] || [[ "${BUILD}" == "local" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml build \
		--build-arg REGISTER=${REGISTER} \
		--build-arg PROJECT_NAME=${PROJECT_NAME} \
		--build-arg VERSION=${VERSION}; \
	fi
	@if [[ "${BUILD}" == "production" ]]; then \
		docker build -t ${REGISTER}/${PROJECT_NAME}/${BUILD}:latest --target base -f deployment/DockerfileProd . ; \
		docker build -t ${REGISTER}/${PROJECT_NAME}/${BUILD}:${VERSION} --target base -f deployment/DockerfileProd . ; \
	fi


push-image:
	@if [[ "${BUILD}" == "production" ]];then \
  		docker login -u ${USER} -p ${PASSWORD} ${REGISTER} ; \
		docker push ${REGISTER}/${PROJECT_NAME}/${BUILD}:${VERSION} ; \
		docker push ${REGISTER}/${PROJECT_NAME}/${BUILD}:latest ; \
	fi


deploy:
	@if [[ "${BUILD}" == "stable" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml down || true ; \
		docker-compose -f deployment/docker-compose.yml up -d; \
	fi
	@if [[ "${BUILD}" == "develop" ]] || [[ "${BUILD}" == "local" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml down || true ; \
		docker-compose -f deployment/docker-compose.yml up -d; \
	fi
	@if [[ "${BUILD}" == "production" ]]; then \
		export APP_IMAGE=${REGISTER}/${PROJECT_NAME}/${BUILD}:latest && docker compose -f deployment/docker-compose-prod.yml down --rmi all  ; \
		export APP_IMAGE=${REGISTER}/${PROJECT_NAME}/${BUILD}:latest && docker compose -f deployment/docker-compose-prod.yml up -d; \
	fi

down:
	@if [[ "${BUILD}" == "stable" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml down; \
	fi
	@if [[ "${BUILD}" == "develop" ]] || [[ "${BUILD}" == "local" ]]; then \
		VERSION=${VERSION} REGISTER=${REGISTER} PROJECT_NAME=${PROJECT_NAME} \
		docker-compose -f deployment/docker-compose.yml down; \
	fi
	@if [[ "${BUILD}" == "production" ]]; then \
		export APP_IMAGE=${REGISTER}/${PROJECT_NAME}/${BUILD}:latest && docker compose -f deployment/docker-compose-prod.yml down --rmi all  ; \
	fi


launch:
	npm install;
	yarn dev
	nano .env
	VITE_BASE_API_URL = ""