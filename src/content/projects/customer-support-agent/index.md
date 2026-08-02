---
title: "Customer Support Agent"
summary: An AI-powered customer support assistant featuring retrieval-augmented generation (RAG), configurable LLM providers, and a production-inspired architecture.
date: "2026-07-20"
order: 1
draft: false
tags:
  - AI
  - Machine Learning
  - RAG
  - FastAPI
  - Streamlit
  - Docker
demoUrl: https://github.com/b-tanyileke/customer_support_agent/blob/main/data/support-agent-demo.gif
repoUrl: https://github.com/b-tanyileke/customer_support_agent

---

# Customer Support Agent

## Project at a Glance

| Attribute | Value |
| --------- | ----- |
| **Role** | Sole Developer |
| **Project Type** | Personal Project |
| **Status** | Complete |
| **Focus** | Retrieval-Augmented Generation (RAG), AI Applications |
| **Technologies** | Python, Sentence Transformers, FastAPI, Streamlit, FAISS, Docker, Ollama, OpenAI, Gemini |
| **Repository** | [GitHub](https://github.com/b-tanyileke/customer_support_agent) |

---

## Overview

Customer Support Agent is an AI-powered support system designed to answer customer questions using retrieval-augmented generation (RAG). The application combines document retrieval, configurable large language model providers, and a modern web interface to demonstrate how intelligent customer support systems can be designed using production-inspired software engineering practices.

---

## The Problem

Customer support teams often spend time answering repetitive questions that already exist in documentation. This project explores how retrieval-augmented generation can provide accurate, context-aware responses while maintaining a modular architecture that can evolve as requirements change.

---

## My Solution

I designed and implemented a modular AI-powered customer support system built around a retrieval-first workflow.

The application combines:

- A FastAPI backend responsible for orchestration and APIs
- A Streamlit frontend for user interaction
- FAISS vector search for retrieving relevant documentation
- Configurable LLM providers including Ollama, OpenAI, and Gemini
- Intent classification and human escalation workflows
- Evaluation utilities, automated testing, and Dockerized deployment

By separating these responsibilities into independent components, the system is easier to maintain, extend, and experiment with.

---

## System Architecture

```mermaid
flowchart TD
    A[User Question] --> B[Interface Layer<br/>Streamlit UI / FastAPI / Open WebUI]

    B --> C[Query Handler<br/>Greeting + Request Validation]

    C --> D[Intent Classification<br/>Billing / Technical / Products / Terms / Escalate]

    D --> E[Knowledge Retrieval<br/>Embeddings + FAISS Vector Index]

    E --> F[Retrieved Context + Metadata<br/>Sources / Departments / Similarity Scores]

    F --> G[Orchestrator-Lite<br/>Confidence + Risk Signal Checks]

    G -->|Resolve| H[Configurable LLM Provider<br/>Ollama / OpenAI / Gemini]

    G -->|Escalate| I[Structured Escalation<br/>Case Ref / Department / Response Window]

    H --> J[Final Response<br/>Answer + Intent + Sources + Decision Metadata]
    I --> J
```

---

## Key Engineering Decisions

### Modular Architecture

The backend was designed using independent components so that retrieval, inference, configuration, evaluation, and deployment could evolve without tightly coupling the application.

### Configurable LLM Providers

Instead of depending on a single model provider, the system supports multiple LLM backends, allowing experimentation with local and cloud-hosted models while keeping the application architecture unchanged.

### Retrieval-First Design

Responses are grounded using retrieved documentation before generation, improving relevance and reducing unsupported answers.

### Production-Inspired Tooling

Docker support, automated tests, evaluation scripts, and configuration management were incorporated to improve reproducibility and maintainability.

---

## Why I Built This

I built this project to better understand what it takes to move beyond simple chatbot prototypes and toward AI systems that resemble real-world applications. My goal was to explore how retrieval, orchestration, backend APIs, configurable model providers, testing, and deployment fit together into a cohesive solution.

---

## What I Learned

Building this project strengthened my understanding that designing maintainable AI systems requires careful consideration of data retrieval, backend architecture, configuration management, testing, deployment, and user experience.
