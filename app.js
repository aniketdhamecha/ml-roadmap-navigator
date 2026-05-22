// ==========================================
// ML NAVIGATOR - APPLICATION SCRIPT (app.js)
// ==========================================

// --- 1. ROADMAP CURRICULUM DATA SCHEMA ---
const roadmapData = [
    {
        id: "phase-1",
        numLabel: "Phase 1",
        title: "Mathematics & Prerequisites",
        desc: "Build the critical mathematical foundation required to understand optimization algorithms and model weights.",
        practicalDesc: "Use NumPy to construct vectors, compute matrices, and verify dot products which are the core calculations underlying model parameters.",
        codeSnippet: `import numpy as np

# Create two vectors representing input features and weights
X = np.array([2.5, 1.2, 0.9])
W = np.array([0.4, -0.2, 0.7])
bias = 0.15

# Compute a linear neuron output: W . X + b
neuron_output = np.dot(W, X) + bias
print(f"Neuron Dot Product Activation: {neuron_output:.4f}")

# Matrix Multiplication (representing a full layer)
Inputs = np.array([[2.5, 1.2, 0.9],
                   [1.1, 0.4, 3.1]])
Weights = np.array([[0.4, 0.1],
                    [-0.2, 0.5],
                    [0.7, -0.3]])

layer_outputs = np.dot(Inputs, Weights)
print("Layer Matrix Multiplication Matrix Output:\\n", layer_outputs)`,
        topics: [
            { id: "p1-t1", name: "Linear Algebra", desc: "Vector spaces, dot products, matrix multiplications, transpose, eigenvalues, and eigenvectors." },
            { id: "p1-t2", name: "Multivariate Calculus", desc: "Derivatives, partial derivatives, chain rule, and vector gradients for optimization." },
            { id: "p1-t3", name: "Probability & Stats", desc: "Mean, variance, standard deviation, probability distributions, Bayes' Theorem, and correlation coefficients." },
            { id: "p1-t4", name: "Programming Foundations", desc: "Python syntax, control flow, functions, OOP, and data structures (lists, dicts)." }
        ],
        resources: [
            { label: "3Blue1Brown - Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" },
            { label: "Khan Academy - Multivariable Calculus", url: "https://www.khanacademy.org/math/multivariable-calculus" },
            { label: "StatQuest - Statistics Fundamentals", url: "https://youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYy10UQWtHsLk" }
        ],
        badge: "Theory Core"
    },
    {
        id: "phase-2",
        numLabel: "Phase 2",
        title: "Data Engineering & Analysis",
        desc: "Learn to clean, manipulate, and explore real-world datasets before training any models.",
        practicalDesc: "Use Pandas to create structured tables (DataFrames), clean missing values, group records, and prepare data arrays for consumption.",
        codeSnippet: `import pandas as pd
import numpy as np

# Mock raw dataset with some missing elements
data = {
    'Hours_Studied': [8, 3, 9, np.nan, 2],
    'Passed_Exam': [1, 0, 1, 1, 0]
}
df = pd.DataFrame(data)

# Clean dataset: fill missing numeric elements with the column average
mean_hours = df['Hours_Studied'].mean()
df['Hours_Studied'] = df['Hours_Studied'].fillna(mean_hours)

# Perform quick feature filtering and grouping
grouped = df.groupby('Passed_Exam').mean()
print("Cleaned DataFrame Grouped Averages:\\n", grouped)`,
        topics: [
            { id: "p2-t1", name: "Data Manipulation (Pandas)", desc: "Loading data files, filtering, merging, sorting, handling nulls, and aggregations." },
            { id: "p2-t2", name: "Vector Arrays (NumPy)", desc: "Multidimensional arrays, slicing, boolean masks, element-wise math, and linear functions." },
            { id: "p2-t3", name: "Data Visualization", desc: "Plotting relationships with Matplotlib and statistical plots with Seaborn." },
            { id: "p2-t4", name: "Feature Prep", desc: "One-hot encoding for strings, handling outliers, min-max scaling, and standard scaling." }
        ],
        resources: [
            { label: "Kaggle - Pandas Hands-on Course (Free)", url: "https://www.kaggle.com/learn/pandas" },
            { label: "Python Data Science Handbook", url: "https://jakevdp.github.io/PythonDataScienceHandbook/" },
            { label: "Seaborn - Visualizing Statistical Data", url: "https://seaborn.pydata.org/tutorial.html" }
        ],
        badge: "Data Prep"
    },
    {
        id: "phase-3",
        numLabel: "Phase 3",
        title: "Classical Machine Learning",
        desc: "Dive into core mathematical models for classification, regression, and clustering.",
        practicalDesc: "Load a real dataset, divide it into train/test subsets, train a Random Forest model, and print accuracy metrics using Scikit-Learn.",
        codeSnippet: `from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score

# 1. Generate artificial classification features
X, y = make_classification(n_samples=500, n_features=4, random_state=42)

# 2. Divide data into training (80%) and testing subsets (20%)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)

# 3. Fit Random Forest Classifier
clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf.fit(X_train, y_train)

# 4. Make prediction and score accuracy
preds = clf.predict(X_test)
print(f"Validation Accuracy: {accuracy_score(y_test, preds)*100:.2f}%\\n")
print("Detailed Model Classification Performance:\\n", classification_report(y_test, preds))`,
        topics: [
            { id: "p3-t1", name: "Supervised Learning", desc: "Linear regression, logistic regression, support vector machines, decision trees, and random forests." },
            { id: "p3-t2", name: "Unsupervised Learning", desc: "K-Means clustering, PCA dimensionality reduction, and hierarchical clustering." },
            { id: "p3-t3", name: "Hyperparameter Tuning", desc: "Grid Search and Random Search to optimize tree depth, learning rate, and penalty values." },
            { id: "p3-t4", name: "Validation Metrics", desc: "Precision, recall, F1-score, ROC-AUC, Mean Squared Error, and Cross-Validation splits." }
        ],
        resources: [
            { label: "Coursera - Stanford ML Specialization (Andrew Ng)", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
            { label: "Scikit-Learn - Dynamic Getting Started Guide", url: "https://scikit-learn.org/stable/getting_started.html" },
            { label: "Hands-On ML Book (Géron)", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/" }
        ],
        badge: "Predictive Models"
    },
    {
        id: "phase-4",
        numLabel: "Phase 4",
        title: "Deep Learning Foundations",
        desc: "Unlock neural networks capable of recognizing features, images, and sequence mappings.",
        practicalDesc: "Build and inspect a multi-layer neural network with feedforward linear layers and activation functions in PyTorch.",
        codeSnippet: `import torch
import torch.nn as nn

# Define a simple Multi-Layer Neural Network
class SimpleNeuralNet(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super(SimpleNeuralNet, self).__init__()
        # Feedforward layers
        self.input_layer = nn.Linear(input_dim, hidden_dim)
        self.activation = nn.ReLU() # ReLU activation function
        self.output_layer = nn.Linear(hidden_dim, output_dim)
        
    def forward(self, x):
        out = self.input_layer(x)
        out = self.activation(out)
        out = self.output_layer(out)
        return out

# Initialize model architecture and forward pass mock data
model = SimpleNeuralNet(input_dim=8, hidden_dim=16, output_dim=2)
dummy_x = torch.randn(1, 8) # one batch of 8 input elements
predictions = model(dummy_x)

print("Forward Pass Predictions Tensor (Raw Logits):\\n", predictions)`,
        topics: [
            { id: "p4-t1", name: "Artificial Neural Networks", desc: "Feedforward architecture, weights, bias, activation functions (ReLU, Sigmoid), and Backpropagation." },
            { id: "p4-t2", name: "Convolutional Nets (CNN)", desc: "Feature filters, kernel sizes, pooling layers, and image applications." },
            { id: "p4-t3", name: "Recurrent Networks (RNN)", desc: "Sequence processing, vanishing gradient problem, LSTMs, and GRUs." },
            { id: "p4-t4", name: "Deep Frameworks (PyTorch/TF)", desc: "GPU tensors, automatic gradients (autograd), optimizers (Adam, SGD), and dataset loaders." }
        ],
        resources: [
            { label: "DeepLearning.AI - Deep Learning Specialization", url: "https://www.deeplearning.ai/courses/deep-learning-specialization/" },
            { label: "Fast.ai - Practical Deep Learning (Free)", url: "https://course.fast.ai/" },
            { label: "PyTorch - Core Tutorials Roadmap", url: "https://pytorch.org/tutorials/" }
        ],
        badge: "Neural Networks"
    },
    {
        id: "phase-5",
        numLabel: "Phase 5",
        title: "Generative AI & LLMs",
        desc: "Harness the power of self-attention mechanisms, pretrained text models, and fine-tuning.",
        practicalDesc: "Load a transformer pipeline in python to perform text analysis or text generation instantly using pre-trained Hugging Face checkpoints.",
        codeSnippet: `from transformers import pipeline

# 1. Initialize a pretrained text sentiment analysis pipeline
classifier = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")

# 2. Analyze sentiment of sample text
sample_text = "I am absolutely thrilled to build interactive sandboxes in this AI system!"
result = classifier(sample_text)

print(f"Text Input: '{sample_text}'")
print(f"Analyzed Output: {result[0]['label']} with confidence score: {result[0]['score']:.4f}")`,
        topics: [
            { id: "p5-t1", name: "Transformers Architecture", desc: "Attention mechanisms, self-attention, multi-head attention, encoders, and decoders." },
            { id: "p5-t2", name: "Large Language Models", desc: "Tokenization, text generation, prompt engineering patterns, and embeddings." },
            { id: "p5-t3", name: "RAG & Vector Databases", desc: "Retrieval Augmented Generation, context windows, vector embedding indexing (Chroma, Pinecone)." },
            { id: "p5-t4", name: "Fine-Tuning Techniques", desc: "Parameter Efficient Fine-Tuning (PEFT), LoRA, QLoRA, and RLHF concepts." }
        ],
        resources: [
            { label: "Hugging Face - NLP Course (Comprehensive)", url: "https://huggingface.co/learn/nlp-course" },
            { label: "Andrej Karpathy - Let's Build GPT from Scratch", url: "https://youtu.be/kCc8FmEb1nY" },
            { label: "LLM Course Github Roadmap (momegas)", url: "https://github.com/mlabonne/llm-course" }
        ],
        badge: "GenAI Stack"
    },
    {
        id: "phase-6",
        numLabel: "Phase 6",
        title: "MLOps & Productionization",
        desc: "Convert scripts into stable APIs, package them in containers, and monitor them in staging.",
        practicalDesc: "Expose a model prediction endpoint as a lightweight REST API containerized with FastAPI.",
        codeSnippet: `from fastapi import FastAPI
import uvicorn
from pydantic import BaseModel

app = FastAPI(title="ML Model Inference API")

# Define payload validation structure
class InputPayload(BaseModel):
    feature_1: float
    feature_2: float

@app.post("/predict")
def predict_endpoint(payload: InputPayload):
    # Dummy ML model arithmetic logic: f = w1*x1 + w2*x2
    result = (payload.feature_1 * 0.85) + (payload.feature_2 * -0.42)
    return {
        "prediction_value": result,
        "model_version": "v1.0.3",
        "status": "success"
    }

# Run programmatically
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)`,
        topics: [
            { id: "p6-t1", name: "Model Deployment APIs", desc: "FastAPI, Flask, serialization standards (Pickle, Joblib, ONNX)." },
            { id: "p6-t2", name: "Containerization (Docker)", desc: "Packaging Python pipelines, Dockerfiles, docker-compose, and environment controls." },
            { id: "p6-t3", name: "CI/CD & Registries", desc: "MLflow, DVC (Data Version Control), and Git workflows for model code versioning." },
            { id: "p6-t4", name: "Model Monitoring", desc: "Feature drift detection, pipeline automation (Airflow, Prefect), logging inputs." }
        ],
        resources: [
            { label: "Goku Mohandas - Made With ML (High Quality)", url: "https://madewithml.com/" },
            { label: "DataTalks.Club - MLOps Zoomcamp (Free)", url: "https://github.com/DataTalksClub/mlops-zoomcamp" },
            { label: "FastAPI Documentation and Tutorials", url: "https://fastapi.tiangolo.com/" }
        ],
        badge: "Model Ops"
    }
];

// --- 2. GLOBAL STATE ---
let completedTopics = {}; // Map of topicId: boolean
let quizAnswers = {}; // Map of questionIndex: selectedOption
let activePhaseId = "phase-1";

// Load progress from LocalStorage on load
function loadState() {
    try {
        const stored = localStorage.getItem("ml_navigator_completed_topics");
        if (stored) {
            completedTopics = JSON.parse(stored);
        }
        const storedScore = localStorage.getItem("ml_navigator_quiz_score");
        if (storedScore) {
            document.getElementById("header-quiz-score").textContent = storedScore;
        }
    } catch (e) {
        console.error("Failed to load progress from localStorage", e);
    }
}

// Save progress to LocalStorage
function saveProgress() {
    try {
        localStorage.setItem("ml_navigator_completed_topics", JSON.stringify(completedTopics));
        updateProgressUI();
    } catch (e) {
        console.error("Failed to save progress to localStorage", e);
    }
}

// Update Overall Progress indicators
function updateProgressUI() {
    let totalTopics = 0;
    let completedCount = 0;
    
    roadmapData.forEach(phase => {
        phase.topics.forEach(topic => {
            totalTopics++;
            if (completedTopics[topic.id]) {
                completedCount++;
            }
        });
    });

    const percent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
    
    // Update home widget numbers
    document.getElementById("overall-progress-num").innerHTML = `${percent}<span>%</span>`;
    document.getElementById("overall-progress-bar").style.width = `${percent}%`;
    document.getElementById("completed-topics-count").textContent = `${completedCount} / ${totalTopics}`;

    // Update status indicators on active roadmap node list
    roadmapData.forEach(phase => {
        const nodeEl = document.querySelector(`.roadmap-item[data-phase-id="${phase.id}"]`);
        if (nodeEl) {
            const phaseCheckedCount = phase.topics.filter(t => completedTopics[t.id]).length;
            const phaseTotal = phase.topics.length;
            
            // If all done
            if (phaseCheckedCount === phaseTotal) {
                nodeEl.classList.add("completed");
                nodeEl.classList.remove("active-node");
            } else if (phaseCheckedCount > 0) {
                nodeEl.classList.add("active-node");
                nodeEl.classList.remove("completed");
            } else {
                nodeEl.classList.remove("completed");
                nodeEl.classList.remove("active-node");
            }

            const countText = nodeEl.querySelector(".roadmap-topics-count");
            if (countText) {
                countText.textContent = `${phaseCheckedCount}/${phaseTotal} topics done`;
            }
        }
    });
}

// --- 3. DYNAMIC ROUTING / NAVIGATION ---
document.querySelectorAll("nav a, .footer-links a, #logo-home").forEach(link => {
    link.addEventListener("click", function(e) {
        // Only trigger page section routing if there is a data-target
        const targetId = this.getAttribute("data-target") || (this.id === "logo-home" ? "home-section" : null);
        if (!targetId) return;

        e.preventDefault();
        
        // Update nav links active styling
        document.querySelectorAll("nav .nav-link").forEach(navL => navL.classList.remove("active"));
        const matchingLink = document.querySelector(`nav a[data-target="${targetId}"]`);
        if (matchingLink) matchingLink.classList.add("active");

        // Toggle sections
        document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
        const targetSec = document.getElementById(targetId);
        if (targetSec) {
            targetSec.classList.add("active");
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Special trigger: If navigating to Sandbox, redraw high DPI canvas
        if (targetId === "sandbox-section") {
            setTimeout(resizeCanvas, 50);
        }
    });
});

// Home CTA buttons routing
document.getElementById("btn-start-learning").addEventListener("click", () => {
    document.querySelector('nav a[data-target="roadmap-section"]').click();
});
document.getElementById("btn-go-sandbox").addEventListener("click", () => {
    document.querySelector('nav a[data-target="sandbox-section"]').click();
});

// --- 4. DYNAMIC ROADMAP RENDERING ---
function renderRoadmap() {
    const container = document.getElementById("roadmap-nodes-container");
    container.innerHTML = "";

    roadmapData.forEach((phase, idx) => {
        const item = document.createElement("div");
        item.className = "roadmap-item";
        item.setAttribute("data-phase-id", phase.id);

        const phaseCheckedCount = phase.topics.filter(t => completedTopics[t.id]).length;
        if (phaseCheckedCount === phase.topics.length) {
            item.classList.add("completed");
        } else if (phaseCheckedCount > 0) {
            item.classList.add("active-node");
        }

        item.innerHTML = `
            <div class="roadmap-node">${idx + 1}</div>
            <div class="glass-panel roadmap-card">
                <div class="roadmap-phase-num">${phase.numLabel}</div>
                <h3 class="roadmap-phase-title">
                    <span>${phase.title}</span>
                    <i class="fa-solid fa-circle-check status-icon"></i>
                </h3>
                <p class="roadmap-phase-desc">${phase.desc}</p>
                <div class="roadmap-meta">
                    <span class="roadmap-topics-count">${phaseCheckedCount}/${phase.topics.length} topics done</span>
                    <span class="roadmap-badge">${phase.badge}</span>
                </div>
            </div>
        `;

        // Card Click opens Drawer
        item.querySelector(".roadmap-card").addEventListener("click", () => {
            openDrawer(phase.id);
        });

        container.appendChild(item);
    });
}

// --- 5. DRAWER LOGIC ---
const drawer = document.getElementById("detail-drawer");
document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
});

function openDrawer(phaseId) {
    activePhaseId = phaseId;
    const phase = roadmapData.find(p => p.id === phaseId);
    if (!phase) return;

    // Set textual properties
    document.getElementById("drawer-phase-num").textContent = phase.numLabel;
    document.getElementById("drawer-phase-title").textContent = phase.title;
    document.getElementById("drawer-practical-desc").textContent = phase.practicalDesc;
    document.getElementById("drawer-code-snippet").textContent = phase.codeSnippet;

    // Render Syllabus Checklist
    const checklistContainer = document.getElementById("drawer-checklist-container");
    checklistContainer.innerHTML = "";

    phase.topics.forEach(topic => {
        const itemEl = document.createElement("div");
        itemEl.className = `checklist-item ${completedTopics[topic.id] ? 'checked' : ''}`;
        itemEl.innerHTML = `
            <div class="custom-checkbox">
                <i class="fa-solid fa-check"></i>
            </div>
            <div class="checklist-info">
                <div class="checklist-topic-name">${topic.name}</div>
                <div class="checklist-topic-desc">${topic.desc}</div>
            </div>
        `;

        // Toggle checklist on click
        itemEl.addEventListener("click", () => {
            completedTopics[topic.id] = !completedTopics[topic.id];
            
            if (completedTopics[topic.id]) {
                itemEl.classList.add("checked");
            } else {
                itemEl.classList.remove("checked");
            }
            saveProgress();
        });

        checklistContainer.appendChild(itemEl);
    });

    // Render Resources
    const resourcesContainer = document.getElementById("drawer-resources-container");
    resourcesContainer.innerHTML = "";

    phase.resources.forEach(res => {
        const a = document.createElement("a");
        a.href = res.url;
        a.target = "_blank";
        a.className = "resource-link";
        a.innerHTML = `
            <span><i class="fa-solid fa-graduation-cap" style="margin-right: 8px; color: var(--secondary);"></i> ${res.label}</span>
            <i class="fa-solid fa-chevron-right"></i>
        `;
        resourcesContainer.appendChild(a);
    });

    // Show Drawer
    drawer.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeDrawer() {
    drawer.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable background scrolling
}


// --- 6. INTERACTIVE ML SANDBOX (GRADIENT DESCENT) ---
const canvas = document.getElementById("regression-canvas");
const ctx = canvas.getContext("2d");
let points = []; // Array of {x, y} normalized values in range [0, 1]

// Model Parameters
let m = 0; // Slope
let c = 0; // Intercept
let loss = 0.0000;
let isTraining = false;
let trainingAnimId = null;

// Scale helper coordinates
function resizeCanvas() {
    const parent = canvas.parentElement;
    // Set actual rendering dimensions based on bounding rectangles for crisp High-DPI screens
    const rect = parent.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    drawCanvas();
}

window.addEventListener("resize", resizeCanvas);

// Translate grid mathematics space to canvas coordinates
// Math ranges: X in [0, 1], Y in [0, 1]
// On canvas: X=0 => Left padding, Y=0 => Bottom padding
const pad = 50; // pixels padding for graph margins

function toCanvasCoords(mx, my) {
    const w = canvas.width - 2 * pad;
    const h = canvas.height - 2 * pad;
    const cx = pad + mx * w;
    const cy = canvas.height - pad - my * h; // Y scale goes upwards in math, downwards in pixels
    return { cx, cy };
}

function toMathCoords(cx, cy) {
    const w = canvas.width - 2 * pad;
    const h = canvas.height - 2 * pad;
    const mx = Math.max(0, Math.min(1, (cx - pad) / w));
    const my = Math.max(0, Math.min(1, (canvas.height - pad - cy) / h));
    return { mx, my };
}

// Redraw Cartesian plane
function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const w = canvas.width;
    const h = canvas.height;

    // Draw grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
    ctx.lineWidth = 1;
    const gridDivs = 10;
    for (let i = 0; i <= gridDivs; i++) {
        // Vertical lines
        const mx = i / gridDivs;
        const cCoordsV1 = toCanvasCoords(mx, 0);
        const cCoordsV2 = toCanvasCoords(mx, 1);
        ctx.beginPath();
        ctx.moveTo(cCoordsV1.cx, pad);
        ctx.lineTo(cCoordsV2.cx, h - pad);
        ctx.stroke();

        // Horizontal lines
        const my = i / gridDivs;
        const cCoordsH1 = toCanvasCoords(0, my);
        const cCoordsH2 = toCanvasCoords(1, my);
        ctx.beginPath();
        ctx.moveTo(pad, cCoordsH1.cy);
        ctx.lineTo(w - pad, cCoordsH2.cy);
        ctx.stroke();
    }

    // Draw Main Axes border
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, w - 2 * pad, h - 2 * pad);

    // Draw Axes labels
    ctx.fillStyle = "var(--text-dark)";
    ctx.font = "10px var(--font-mono)";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    
    // X labels
    for (let i = 0; i <= 5; i++) {
        const val = i / 5;
        const coords = toCanvasCoords(val, 0);
        ctx.fillText(val.toFixed(1), coords.cx, h - pad + 10);
    }
    
    // Y labels
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = 0; i <= 5; i++) {
        const val = i / 5;
        const coords = toCanvasCoords(0, val);
        ctx.fillText(val.toFixed(1), pad - 10, coords.cy);
    }

    // Label axis text
    ctx.fillStyle = "var(--text-muted)";
    ctx.font = "11px var(--font-sans)";
    ctx.textAlign = "center";
    ctx.fillText("Feature Variable (Normalized Input X)", w / 2, h - pad + 30);
    
    ctx.save();
    ctx.translate(pad - 35, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Target Label (Normalized Output Y)", 0, 0);
    ctx.restore();

    // Draw linear regression prediction line
    if (points.length > 0 || m !== 0 || c !== 0) {
        const start = toCanvasCoords(0, c);
        const end = toCanvasCoords(1, m * 1 + c);
        
        ctx.strokeStyle = "var(--primary)";
        ctx.lineWidth = 3;
        ctx.shadowColor = "rgba(0, 242, 254, 0.4)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(start.cx, start.cy);
        ctx.lineTo(end.cx, end.cy);
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow
    }

    // Draw datasets data points
    points.forEach(pt => {
        const cCoords = toCanvasCoords(pt.x, pt.y);
        
        ctx.fillStyle = "var(--accent)";
        ctx.shadowColor = "rgba(244, 63, 94, 0.5)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cCoords.cx, cCoords.cy, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        // White core dot
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cCoords.cx, cCoords.cy, 2, 0, 2 * Math.PI);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
    });
}

// Add data point logic on click
canvas.addEventListener("mousedown", (e) => {
    if (isTraining) return; // Freeze canvas edits during gradient steps
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    
    // Bounds check to ensure click is inside axis bounding box
    if (cx >= pad && cx <= canvas.width - pad && cy >= pad && cy <= canvas.height - pad) {
        const mathCoords = toMathCoords(cx, cy);
        points.push({ x: mathCoords.mx, y: mathCoords.my });
        
        // Recalculate instant loss with new points
        calculateLoss();
        drawCanvas();
    }
});

// MSE calculation formula
function calculateLoss() {
    if (points.length === 0) {
        loss = 0.0000;
        updateSandboxLabels();
        return;
    }
    let totalError = 0;
    points.forEach(pt => {
        const prediction = m * pt.x + c;
        totalError += Math.pow(pt.y - prediction, 2);
    });
    // Loss = 1 / 2N * sum(errors^2)
    loss = totalError / (2 * points.length);
    updateSandboxLabels();
}

function updateSandboxLabels() {
    document.getElementById("val-loss").textContent = loss.toFixed(4);
    document.getElementById("val-slope").textContent = m.toFixed(2);
    document.getElementById("val-intercept").textContent = c.toFixed(2);
}

// Controls Sliders
const sliderLR = document.getElementById("slider-lr");
const lblLR = document.getElementById("lbl-lr");
sliderLR.addEventListener("input", (e) => {
    lblLR.textContent = e.target.value;
});

const sliderEpochs = document.getElementById("slider-epochs");
const lblEpochs = document.getElementById("lbl-epochs");
sliderEpochs.addEventListener("input", (e) => {
    lblEpochs.textContent = e.target.value;
});

// Generate Random Points with linear relationships
document.getElementById("btn-random-points").addEventListener("click", () => {
    if (isTraining) return;
    
    // Clear old points
    points = [];
    
    // Random actual target values: Y = 0.6 * X + 0.2 + random noise
    const actualM = Math.random() * 0.6 + 0.2; // [0.2, 0.8]
    const actualC = Math.random() * 0.3 + 0.1; // [0.1, 0.4]
    
    const count = 12;
    for (let i = 0; i < count; i++) {
        const x = 0.1 + (i / (count - 1)) * 0.8; // Space points somewhat evenly [0.1, 0.9]
        const noise = (Math.random() - 0.5) * 0.12; // slight Gaussian-like offset
        const y = Math.max(0.05, Math.min(0.95, actualM * x + actualC + noise));
        points.push({ x, y });
    }
    
    // Reset parameters so users see it converge from scratch
    m = 0;
    c = 0.1;
    calculateLoss();
    drawCanvas();
});

// Clear canvas button
document.getElementById("btn-clear-canvas").addEventListener("click", () => {
    isTraining = false;
    if (trainingAnimId) cancelAnimationFrame(trainingAnimId);
    points = [];
    m = 0;
    c = 0;
    loss = 0;
    updateSandboxLabels();
    drawCanvas();
    
    const btn = document.getElementById("btn-train");
    btn.innerHTML = `<i class="fa-solid fa-play"></i> Train Gradient Descent`;
    btn.style.background = "";
});

// Gradient Descent Animation Loop
document.getElementById("btn-train").addEventListener("click", function() {
    if (points.length === 0) {
        alert("Please click on the grid to add some data points first, or use 'Generate Random Points'!");
        return;
    }

    if (isTraining) {
        // Pause/stop current process
        isTraining = false;
        if (trainingAnimId) cancelAnimationFrame(trainingAnimId);
        this.innerHTML = `<i class="fa-solid fa-play"></i> Resume Training`;
        this.style.background = "";
    } else {
        // Start process
        isTraining = true;
        this.innerHTML = `<i class="fa-solid fa-pause"></i> Pause Training`;
        this.style.background = "var(--accent)";
        
        const lr = parseFloat(sliderLR.value);
        const targetEpochs = parseInt(sliderEpochs.value);
        let epoch = 0;

        function runStep() {
            if (!isTraining) return;

            // 1. Calculate weights gradients
            let d_m = 0;
            let d_c = 0;
            const N = points.length;

            points.forEach(pt => {
                const diff = pt.y - (m * pt.x + c);
                d_m += - (2/N) * pt.x * diff;
                d_c += - (2/N) * diff;
            });

            // 2. Adjust coefficients m & c in opposite direction of slope gradients
            m = m - lr * d_m;
            c = c - lr * d_c;

            calculateLoss();
            drawCanvas();

            epoch++;

            if (epoch < targetEpochs && isTraining) {
                trainingAnimId = requestAnimationFrame(runStep);
            } else {
                isTraining = false;
                document.getElementById("btn-train").innerHTML = `<i class="fa-solid fa-rotate-right"></i> Re-Train Model`;
                document.getElementById("btn-train").style.background = "";
            }
        }

        runStep();
    }
});


// --- 7. DIAGNOSTIC ASSESSMENT QUIZ ENGINE ---
const quizQuestions = [
    {
        q: "Which math branch is primarily used to adjust neural network weights via gradients during optimization?",
        options: [
            "Discrete Graph Theory",
            "Multivariable Calculus (Partial Derivatives)",
            "Complex Abstract Algebra",
            "Trigonometry Coordinates"
        ],
        correct: 1,
        phaseRec: "phase-1"
    },
    {
        q: "If you have missing numeric data in a Pandas DataFrame column, what is a standard preprocessing step?",
        options: [
            "Convert the entire dataset into a string type",
            "Apply min-max scaling directly onto the missing fields",
            "Impute missing entries with column averages or median values",
            "Perform a dot product multiplication with raw numpy weights"
        ],
        correct: 2,
        phaseRec: "phase-2"
    },
    {
        q: "Which metric is best suited to evaluate a model's performance on highly imbalanced binary classification datasets?",
        options: [
            "Mean Squared Error (MSE)",
            "R-Squared Coeff (R²)",
            "Precision-Recall F1-Score",
            "Standard Deviation"
        ],
        correct: 2,
        phaseRec: "phase-3"
    },
    {
        q: "What activation function is commonly added after Linear layers to introduce non-linearity by capping values below zero?",
        options: [
            "Rectified Linear Unit (ReLU)",
            "MSE Loss Formula",
            "Gaussian Distribution",
            "Vector Dot Product"
        ],
        correct: 0,
        phaseRec: "phase-4"
    },
    {
        q: "In Large Language Models, what does 'RAG' stand for?",
        options: [
            "Regularized Activation Gradient",
            "Retrieval-Augmented Generation",
            "Recursive Attention Grid",
            "Randomized Array Grouping"
        ],
        correct: 1,
        phaseRec: "phase-5"
    }
];

let currentQuestionIndex = 0;

function renderQuiz() {
    const wrapper = document.getElementById("quiz-content");
    const progressFill = document.getElementById("quiz-progress");
    
    // Calculate progress ratio
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;

    // If quiz is finished, show results card
    if (currentQuestionIndex >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    
    let optionsHtml = "";
    question.options.forEach((opt, idx) => {
        const optionLetter = String.fromCharCode(65 + idx); // A, B, C, D
        const isSelected = quizAnswers[currentQuestionIndex] === idx;
        optionsHtml += `
            <div class="quiz-option ${isSelected ? 'selected' : ''}" data-opt-idx="${idx}">
                <div class="quiz-option-letter">${optionLetter}</div>
                <div>${opt}</div>
            </div>
        `;
    });

    wrapper.innerHTML = `
        <div class="quiz-q-num">Question ${currentQuestionIndex + 1} of ${quizQuestions.length}</div>
        <h3 class="quiz-question">${question.q}</h3>
        <div class="quiz-options">
            ${optionsHtml}
        </div>
        <div style="display: flex; justify-content: flex-end;">
            <button class="btn btn-primary" id="btn-quiz-next" disabled>
                Next Question <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `;

    // Attach click events on choices
    document.querySelectorAll(".quiz-option").forEach(card => {
        card.addEventListener("click", function() {
            document.querySelectorAll(".quiz-option").forEach(c => c.classList.remove("selected"));
            this.classList.add("selected");
            
            const selectedIdx = parseInt(this.getAttribute("data-opt-idx"));
            quizAnswers[currentQuestionIndex] = selectedIdx;
            
            document.getElementById("btn-quiz-next").removeAttribute("disabled");
        });
    });

    document.getElementById("btn-quiz-next").addEventListener("click", () => {
        currentQuestionIndex++;
        renderQuiz();
    });
}

function showQuizResults() {
    const wrapper = document.getElementById("quiz-content");
    const progressFill = document.getElementById("quiz-progress");
    progressFill.style.width = `100%`;

    // Compute score
    let score = 0;
    let weakestPhase = null;
    let weakestPhaseIdx = 99;

    quizQuestions.forEach((q, idx) => {
        const userAns = quizAnswers[idx];
        if (userAns === q.correct) {
            score++;
        } else {
            // Find the earliest phase associated with a wrong answer to prioritize math/foundations
            const wrongPhaseData = roadmapData.find(p => p.id === q.phaseRec);
            const wrongPhaseIdx = roadmapData.indexOf(wrongPhaseData);
            if (wrongPhaseIdx < weakestPhaseIdx) {
                weakestPhaseIdx = wrongPhaseIdx;
                weakestPhase = wrongPhaseData;
            }
        }
    });

    // Update state score
    const finalScoreStr = `${score} / ${quizQuestions.length}`;
    localStorage.setItem("ml_navigator_quiz_score", finalScoreStr);
    document.getElementById("header-quiz-score").textContent = finalScoreStr;

    // Recommend Starting node
    let recTitle = "";
    let recDesc = "";
    let recPhaseId = "phase-1";

    if (score === quizQuestions.length) {
        recTitle = "Phase 5: Generative AI & Advanced Models";
        recDesc = "You achieved a perfect score! Your foundations in calculus, data preprocessing, and neural network activations are rock solid. You are fully primed to jump straight into transformers architectures and Large Language Models.";
        recPhaseId = "phase-5";
    } else if (score >= 3 && weakestPhase) {
        recTitle = weakestPhase.title;
        recDesc = `Great core intuition! You answered ${score} questions correctly. However, we recommend starting at **${weakestPhase.numLabel}: ${weakestPhase.title}** to patch up specific topic items.`;
        recPhaseId = weakestPhase.id;
    } else {
        recTitle = "Phase 1: Mathematics & Prerequisites";
        recDesc = "You are at the start of your journey! To succeed in Machine Learning, solid calculus derivatives, NumPy array layouts, and statistical Bayes' concepts are critical. We recommend launching Phase 1 immediately.";
        recPhaseId = "phase-1";
    }

    wrapper.className = "quiz-results";
    wrapper.innerHTML = `
        <div class="results-icon">
            <i class="fa-solid fa-trophy"></i>
        </div>
        <h3 style="font-size: 1.8rem; font-weight: 800;">Diagnostic Complete!</h3>
        <div class="results-score">${finalScoreStr} Score</div>
        
        <div class="results-recommendation">
            <h3>Start Node: ${recTitle}</h3>
            <p>${recDesc}</p>
        </div>

        <div style="display: flex; gap: 1rem;">
            <button class="btn btn-primary" id="btn-go-rec-node">
                Open Recommended Phase <i class="fa-solid fa-folder-open"></i>
            </button>
            <button class="btn btn-secondary" id="btn-reset-quiz">
                Re-take Assessment <i class="fa-solid fa-arrows-rotate"></i>
            </button>
        </div>
    `;

    document.getElementById("btn-reset-quiz").addEventListener("click", () => {
        wrapper.className = "";
        currentQuestionIndex = 0;
        quizAnswers = {};
        renderQuiz();
    });

    document.getElementById("btn-go-rec-node").addEventListener("click", () => {
        // Route to roadmap section first
        document.querySelector('nav a[data-target="roadmap-section"]').click();
        // Open detail drawer for recommended node
        setTimeout(() => {
            openDrawer(recPhaseId);
        }, 300);
    });
}

// --- 8. CURATED RESOURCES CATALOG GRID RENDERING ---
function renderResourcesCatalog() {
    const container = document.getElementById("resources-catalog-container");
    container.innerHTML = "";

    // Flatten all resources from roadmap data and categorise them
    let list = [];
    roadmapData.forEach((phase, pIdx) => {
        phase.resources.forEach((res, rIdx) => {
            // Give difficulty indicators based on phase progression
            let diff = "Intermediate";
            let diffClass = "intermediate";
            if (pIdx <= 1) {
                diff = "Beginner";
                diffClass = "beginner";
            } else if (pIdx >= 4) {
                diff = "Advanced";
                diffClass = "advanced";
            }

            // Assign resource catalog categories
            let type = "Free Course";
            let icon = "fa-solid fa-chalkboard-user";
            if (res.label.includes("Book")) {
                type = "E-Book";
                icon = "fa-solid fa-book-open";
            } else if (res.label.includes("Documentation") || res.label.includes("Handbook") || res.label.includes("Tutorials")) {
                type = "Documentation";
                icon = "fa-solid fa-gears";
            } else if (res.label.includes("3Blue1Brown") || res.label.includes("Karpathy") || res.label.includes("StatQuest")) {
                type = "Video Series";
                icon = "fa-solid fa-circle-play";
            }

            list.push({
                label: res.label,
                url: res.url,
                phaseTitle: phase.title,
                diff,
                diffClass,
                type,
                icon
            });
        });
    });

    list.forEach(res => {
        const card = document.createElement("div");
        card.className = "glass-panel res-card";
        card.innerHTML = `
            <div>
                <div class="res-header">
                    <span class="res-type">${res.type}</span>
                    <i class="${res.icon} res-icon"></i>
                </div>
                <h4 class="res-title">${res.label}</h4>
                <p class="res-desc">Excellent resource supporting learning items from **${res.phaseTitle}**.</p>
            </div>
            <div class="res-footer">
                <span class="res-difficulty ${res.diffClass}">${res.diff}</span>
                <a href="${res.url}" target="_blank" class="res-action">
                    Study Link <i class="fa-solid fa-up-right-from-square"></i>
                </a>
            </div>
        `;
        container.appendChild(card);
    });
}


// --- 9. INITIALIZATION ENTRY ---
document.addEventListener("DOMContentLoaded", () => {
    loadState();
    renderRoadmap();
    renderQuiz();
    renderResourcesCatalog();
    updateProgressUI();
    
    // Perform initial draw on Canvas sandbox grid
    resizeCanvas();
});
