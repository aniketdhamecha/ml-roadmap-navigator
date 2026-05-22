# 🧠 Ultimate Interactive Machine Learning Roadmap & Sandbox

An immersive, zero-dependency, single-page web dashboard designed to guide aspiring data scientists and ML engineers from math prerequisites to deep learning and MLOps.

🚀 **Live Production Link:** [https://ml-roadmap-navigator.vercel.app](https://ml-roadmap-navigator.vercel.app)

---

## ✨ Features

### 1. 📅 6-Phase Curriculum Timeline
A comprehensive, checkable learning syllabus with step-by-step topic breakdowns:
* **Phase 1: Mathematics & Prerequisites** (Linear Algebra, Calculus, Statistics, Python Basics)
* **Phase 2: Data Engineering & Analysis** (Pandas DataFrames, NumPy Vector Arrays, Matplotlib/Seaborn Graphs)
* **Phase 3: Classical Machine Learning** (Supervised Regression, Decision Trees, K-Means Clustering, Validation Metrics)
* **Phase 4: Deep Learning Foundations** (Neural Networks, Backpropagation, CNNs, RNNs/LSTMs)
* **Phase 5: Generative AI & LLMs** (Transformers, Attention mechanisms, Prompt Engineering, RAG, Fine-tuning)
* **Phase 6: MLOps & Productionization** (FastAPI, Docker Containers, CI/CD pipelines, MLflow registries)

> Every phase contains checkable milestones (synced with **`localStorage`**), curated study links (Stanford, Karpathy, fast.ai), and realistic Python snippets (using NumPy, Pandas, Scikit-learn, PyTorch, Hugging Face, and FastAPI).

### 2. 🧪 Interactive Gradient Descent Sandbox
An interactive, high-DPI coordinate plane canvas:
* **Interactive Node Placement:** Add custom coordinates `(X, Y)` directly on the Cartesian grid.
* **Live Optimization Loop:** Set custom **Learning Rates ($\alpha$)** and **Training Epochs**.
* **Visual Convergence:** Watch the regression line adapt and converge onto your data points in real time via step-by-step Gradient Descent derivatives:
  $$\text{MSE Loss} = \frac{1}{2N} \sum_{i=1}^{N} (y_i - (m \cdot x_i + c))^2$$
* **Interactive Statistics:** Live indicators showing current **MSE Loss**, **Slope ($m$)**, and **Intercept ($c$)**.

### 3. 📝 Diagnostic Assessment Quiz
A 5-question baseline assessment test tracking key concepts (calculus, pandas, imbalanced metrics, ReLU activations, and RAG architectures) to evaluate your knowledge and automatically recommend which Roadmap Phase you should start with.

---

## 🛠️ Tech Stack
* **Markup:** Semantic HTML5
* **Styles:** Custom modern Vanilla CSS (featuring HSL neon scales, backdrop-blur glassmorphism, responsive grids, and cubic-bezier transition curves)
* **Logic:** Modern ES6 JavaScript (Zero dependencies, custom Canvas Rendering Context 2D APIs)
* **Hosting:** Vercel Static Hosting Engine

---

## 💻 Local Setup & Development

Getting this running locally is extremely straightforward since there are no external bundlers or node dependencies needed:

1. Clone or download this directory:
   ```bash
   git clone <your-repository-url>
   cd ml-roadmap-navigator
   ```
2. Open `index.html` directly in any web browser, or serve it using a lightweight local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```
3. Navigate to `http://localhost:8000` (or the served port) in your browser.

---

## 🌐 Deploying to Vercel

The project includes a production `vercel.json` optimized for cache control and clean URLs. To deploy this yourself:

```bash
# Install Vercel CLI (if not already installed)
npm install -g vercel

# Run the deployment from your terminal
vercel --yes
```

---

## 📄 License
This curriculum and interactive sandbox is licensed under the [MIT License](LICENSE).
