---
title: "Telco Customer Churn Prediction API"
summary: "An end-to-end machine learning system that predicts customer churn, tracks experiments with MLflow, explains predictions with SHAP, and serves models through a FastAPI API."
date: "2026-06-28"
order: 4
draft: false
tags:
  - Machine Learning
  - Data Science
  - FastAPI
  - MLflow
  - SHAP
  - scikit-learn
repoUrl: https://github.com/b-tanyileke/customer_churn
---

# Telco Customer Churn Prediction API

## Project at a Glance

| Attribute | Value |
| --------- | ----- |
| **Role** | Collaborative Project + Independent Extension |
| **Project Type** | Academic Data Mining Project / ML Engineering Extension |
| **Status** | Complete |
| **Focus** | Classification, Experiment Tracking, Model Deployment |
| **Technologies** | Python, scikit-learn, FastAPI, MLflow, SHAP |
| **Repository** | [GitHub](https://github.com/b-tanyileke/customer_churn) |

---

## Overview

This project focuses on predicting customer churn for a telecommunications company using supervised machine learning.

Originally developed as part of a graduate-level data mining course, the project was later extended into an end-to-end machine learning workflow by adding experiment tracking, model registry management, explainability, and a deployed prediction API.

The final system transforms raw customer data into a trained machine learning model, registers the model with MLflow, and exposes real-time churn predictions through a FastAPI service.

---

## The Problem

Customer retention is a major challenge for telecommunications companies. Losing existing customers is often more expensive than retaining them, making early identification of high-risk customers valuable for business decision-making.

The goal of this project was to build a machine learning system capable of:

- identifying customers likely to churn,
- understanding the factors contributing to churn,
- providing actionable insights for retention strategies.

---

## My Solution

I developed a complete machine learning pipeline that covers the full lifecycle from data preparation to model deployment.

The workflow includes:

- Loading and combining customer datasets containing demographic, billing, service, and satisfaction information
- Performing data preprocessing and feature transformation
- Training and comparing multiple classification algorithms
- Tracking experiments and artifacts with MLflow
- Registering the best-performing model
- Serving predictions through a FastAPI application
- Providing prediction explanations using SHAP

The project demonstrates how a traditional data science workflow can evolve into a more production-oriented machine learning system.

---

## Machine Learning Workflow

```text
              Raw Customer Data
                     │
                     ▼
            Data Preprocessing
     (Encoding + Feature Transformation)
                     │
                     ▼
        Train Multiple ML Models
 (KNN, Logistic Regression, Decision Tree,
 Random Forest, Gradient Boosting)
                     │
                     ▼
          Evaluate Model Performance
     (Accuracy, Recall, F1, ROC-AUC)
                     │
                     ▼
          Track Experiments with MLflow
                     │
                     ▼
             Register Best Model
                     │
                     ▼
             FastAPI Prediction API
```

---

## Key Engineering Decisions

### Comparing Multiple Models

Rather than selecting a single algorithm immediately, multiple classification approaches were evaluated, including KNN, Logistic Regression, Decision Trees, Random Forest, and Gradient Boosting.

This allowed model performance to be compared systematically using multiple evaluation metrics.

---

### Experiment Tracking with MLflow

MLflow was introduced to move beyond manually comparing notebook outputs.

The system tracks:

- model parameters,
- evaluation metrics,
- generated artifacts,
- experiment history.

This makes model development more reproducible and provides a structured way to compare different training runs.

---

### Model Registry

The best-performing model pipeline is registered through MLflow Model Registry.

This allows the API service to load the registered model directly instead of depending on manually managed model files.

---

### Explainable Predictions

SHAP was incorporated to improve model interpretability.

The system provides insights into which features contributed most to individual churn predictions, making the model outputs easier to understand and act upon.

---

## Model Deployment with FastAPI

A major extension of this project was moving beyond model training and exposing the trained model through a REST API.

FastAPI was used to create a lightweight prediction service with:

- health monitoring endpoints,
- interactive Swagger documentation,
- real-time churn prediction requests.

The deployed API accepts customer information and returns:

- churn prediction,
- churn risk category,
- contributing factors influencing the prediction.

This transformed the project from a machine learning experiment into a complete inference workflow.

---

## What I Learned

This project strengthened my understanding of the machine learning lifecycle.

Through this work, I gained experience not only in building classification models, but also in the engineering practices required to make machine learning systems reliable and usable.

Key lessons included:

- designing reproducible ML workflows,
- tracking experiments systematically,
- improving model transparency through explainability,
- serving trained models through APIs.

The project reinforced that successful machine learning applications require both strong modeling techniques and thoughtful software engineering.

---

## Future Improvements

Potential improvements include:

- adding automated tests for preprocessing and API behavior,
- improving input validation,
- adding additional model tuning strategies,
- implementing model monitoring and drift detection,
- creating a business dashboard for reviewing churn risk segments.
