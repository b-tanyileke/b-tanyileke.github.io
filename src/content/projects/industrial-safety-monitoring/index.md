---
title: "Industrial Safety Monitoring"
summary: A computer vision system that detects personal protective equipment (PPE) violations in real time using YOLO object detection, ByteTrack, and OpenCV.
date: "2026-06-25"
order: 3
draft: false
tags:
  - Computer Vision
  - YOLO
  - OpenCV
  - Streamlit
  - ByteTrack
  - Python
demoUrl: https://github.com/b-tanyileke/industrial-safety-monitoring/blob/main/data/output/processed_video.gif
repoUrl: https://github.com/b-tanyileke/industrial-safety-monitoring
---

# Industrial Safety Monitoring

## Project at a Glance

| Attribute | Value |
| --------- | ------- |
| **Role** | Sole Developer |
| **Project Type** | Personal Project |
| **Status** | In Progress |
| **Focus** | Real-Time Computer Vision, Workplace Safety |
| **Technologies** | Python, YOLO, OpenCV, ByteTrack, Streamlit |
| **Repository** | [GitHub](https://github.com/b-tanyileke/industrial-safety-monitoring) |

---

## Overview

Industrial Safety Monitoring is a real-time computer vision application designed to detect workplace safety violations from cam feeds or recorded video. The system identifies people, verifies whether required personal protective equipment (PPE) is being worn, tracks individuals across frames, logs incidents, and generates annotated video output for later review.

The project explores how modern object detection and tracking techniques can be combined to build practical safety monitoring solutions suitable for industrial environments.

---

## The Problem

Monitoring compliance with workplace safety regulations is often a manual process that requires continuous human supervision. As facilities grow larger and operations become more complex, ensuring that every worker consistently wears the required protective equipment becomes increasingly difficult.

This project investigates how computer vision can automate parts of that process by continuously monitoring video streams and identifying potential PPE violations in real time.

---

## My Solution

I designed a modular computer vision pipeline that performs detection, tracking, rule evaluation, logging, and visualization in a single workflow.

The application combines:

- YOLO models for person and PPE detection
- ByteTrack for maintaining identities across video frames
- OpenCV for video processing and annotation
- Rule-based violation detection for missing helmets and safety vests
- Incident logging with image capture
- Streamlit dashboard for reviewing recorded violations

The architecture separates detection, tracking, rule evaluation, and reporting into independent modules, making the system easier to extend and maintain.

---

## System Architecture

```text
                Webcam / Video
                      │
                      ▼
              Person Detection (YOLO)
                      │
                      ▼
               PPE Detection (YOLO)
                      │
                      ▼
             Multi-Object Tracking
                 (ByteTrack)
                      │
                      ▼
          Safety Rule Evaluation Engine
        Helmet • Vest • Restricted Zone
                      │
                      ▼
        Incident Logging & Image Capture
                      │
                      ▼
         Annotated Video + Dashboard
```

---

## Key Engineering Decisions

### Modular Processing Pipeline

The application separates detection, tracking, safety evaluation, logging, and visualization into individual components, allowing each module to evolve independently.

### Persistent Object Tracking

ByteTrack maintains person identities across consecutive frames, enabling violations to be associated with specific tracked individuals instead of isolated detections.

### Automated Incident Logging

Every detected safety violation is recorded with timestamps and supporting images, creating an auditable record that can later be reviewed through the dashboard.

### Real-Time Feedback

Bounding boxes, labels, and violation indicators are rendered directly onto the processed video stream, providing immediate visual feedback during monitoring.

---

## Why I Built This

I built this project to explore how computer vision can be applied to real-world industrial safety challenges. Beyond object detection, I wanted to understand how tracking, rule-based reasoning, logging, and visualization combine to create an end-to-end monitoring system capable of supporting workplace safety operations.

---

## What I Learned

This project strengthened my understanding of designing real-time computer vision pipelines that extend beyond object detection. I gained experience integrating multiple models, maintaining object identities across video frames, organizing modular processing pipelines, and building supporting tools that transform raw detections into actionable safety insights.
