# 🏨 SmartStay — Airbnb Room Type Prediction

<p align="center">
  <img src="assets/smartstay-homepage.png" alt="SmartStay Website Screenshot" width="900"/>
</p>

<p align="center">
  <b>Machine Learning powered web application for predicting Airbnb room types</b>
</p>

<p align="center">
  <a href="https://smartstay-1-ny6n.onrender.com">🌐 Live Demo</a>
  •
  <a href="https://github.com/anshu0089r/SmartStay">💻 GitHub Repository</a>
</p>

---

## 📌 About the Project

**SmartStay** is a Machine Learning based web application that predicts the **room type of an Airbnb listing** based on different listing and host-related attributes.

The project uses a **Random Forest classification model** trained on Airbnb listing data from **New York City**. The trained model is integrated with a **FastAPI backend** and connected to a web-based frontend where users can enter listing information and receive a prediction.

The application is deployed on **Render**, making the model accessible through a live web application.

### 🎯 Project Objective

The main objective of SmartStay is to demonstrate how a Machine Learning model can be transformed into a usable web application.

The complete workflow is:

```text
Airbnb Dataset
      ↓
Data Cleaning & Preprocessing
      ↓
Exploratory Data Analysis
      ↓
Feature Engineering
      ↓
Machine Learning Model
      ↓
Random Forest Classifier
      ↓
Model Serialization
      ↓
FastAPI Backend
      ↓
Web Interface
      ↓
Room Type Prediction
```

---

## 🌐 Live Demo

🚀 **Try SmartStay here:**

https://smartstay-1-ny6n.onrender.com

The deployed application provides a form where users can enter Airbnb listing details and request a room-type prediction.

---

## 📸 Application Preview

The following screenshot shows the deployed SmartStay web application:

<p align="center">
  <img src="assets/smartstay-homepage.png" alt="SmartStay Application Screenshot" width="900"/>
</p>

> **Note:** Save your actual website screenshot as `assets/smartstay-homepage.png` before pushing this README to GitHub.

---

## ✨ Features

### 🤖 Machine Learning Prediction

* Predicts the room type of an Airbnb listing.
* Uses a trained **Random Forest** classification model.
* Provides prediction confidence along with the predicted class.

### 📝 Listing Information

Users can provide:

* Latitude
* Longitude
* Borough
* Neighbourhood
* Price per night
* Minimum nights
* Number of available days per year
* Total reviews
* Reviews per month
* Host's number of listings

### ⚡ FastAPI Backend

The Machine Learning model is exposed through a REST API using **FastAPI**.

### 🌐 Web Interface

The frontend provides an easy-to-use interface for entering listing information and requesting predictions.

### ☁️ Cloud Deployment

The application is deployed and publicly accessible using **Render**.

### 🔄 Interactive Prediction

Users can enter listing information and click **Get Prediction** to receive the model's result.

---

## 🧠 Machine Learning

### Dataset

The project is based on **New York City Airbnb listing data**.

The dataset contains information related to Airbnb listings, including:

* Location
* Price
* Minimum stay
* Availability
* Reviews
* Host information
* Room type

### Target Variable

The Machine Learning model predicts:

```text
Room Type
```

Possible room categories in the dataset include:

* Entire home/apt
* Private room
* Shared room

---

## 🌳 Machine Learning Model

The project uses a:

### Random Forest Classifier

Random Forest is an ensemble Machine Learning algorithm that combines multiple decision trees to make a final prediction.

Conceptually:

```text
                    Airbnb Listing
                          │
             ┌────────────┼────────────┐
             ↓            ↓            ↓
          Tree 1        Tree 2       Tree 3
             │            │            │
             ↓            ↓            ↓
        Prediction    Prediction   Prediction
             │            │            │
             └────────────┼────────────┘
                          ↓
                  Majority Voting
                          ↓
                 Final Room Type
```

Random Forest was selected because it works well with tabular datasets and can capture non-linear relationships between features.

---

## 📊 Input Features

The application uses the following listing features for prediction:

| Feature                          | Description                              |
| -------------------------------- | ---------------------------------------- |
| `latitude`                       | Geographic latitude of the listing       |
| `longitude`                      | Geographic longitude of the listing      |
| `borough`                        | NYC borough where the listing is located |
| `neighbourhood`                  | Neighbourhood of the listing             |
| `price`                          | Price per night                          |
| `minimum_nights`                 | Minimum number of nights required        |
| `availability_365`               | Number of available days in a year       |
| `number_of_reviews`              | Total number of reviews                  |
| `reviews_per_month`              | Average reviews received per month       |
| `calculated_host_listings_count` | Number of listings managed by the host   |

---

## 🔮 Prediction Output

After submitting the listing information, SmartStay returns the predicted room type.

Example:

```text
Predicted Room Type:
Entire home/apt

Confidence:
92%
```

The application also displays the prediction through its result/departure-board style interface.

---

## 🏗️ Project Architecture

```text
                    ┌─────────────────────┐
                    │     User Browser    │
                    └──────────┬──────────┘
                               │
                               │ HTTP Request
                               ↓
                    ┌─────────────────────┐
                    │   SmartStay Web UI  │
                    └──────────┬──────────┘
                               │
                               │ POST /predict
                               ↓
                    ┌─────────────────────┐
                    │   FastAPI Backend   │
                    └──────────┬──────────┘
                               │
                               ↓
                    ┌─────────────────────┐
                    │  Preprocessing      │
                    │     Pipeline        │
                    └──────────┬──────────┘
                               │
                               ↓
                    ┌─────────────────────┐
                    │ Random Forest Model │
                    └──────────┬──────────┘
                               │
                               ↓
                    ┌─────────────────────┐
                    │ Prediction +        │
                    │ Confidence          │
                    └──────────┬──────────┘
                               │
                               ↓
                    ┌─────────────────────┐
                    │    Web Interface    │
                    └─────────────────────┘
```

---

## 🛠️ Tech Stack

### Machine Learning

* Python
* Pandas
* NumPy
* Scikit-learn
* Random Forest
* Joblib

### Backend

* FastAPI
* Uvicorn
* Pydantic

### Frontend

* HTML
* CSS
* JavaScript

### Deployment

* Render

### Development Tools

* Jupyter Notebook
* VS Code
* Git
* GitHub
* Postman / FastAPI Swagger UI

---

## 📂 Project Structure

```text
SmartStay/
│
├── assets/
│   └── smartstay-homepage.png
│
├── app.py
│
├── model.pkl
│
├── requirements.txt
│
├── README.md
│
├── notebooks/
│   └── ...
│
└── ...
```

> Your actual folder structure may differ. Keep this section synchronized with your repository structure.

---

## 🚀 Getting Started

Follow these steps to run SmartStay locally.

### 1. Clone the Repository

```bash
git clone https://github.com/anshu0089r/SmartStay.git
```

Move into the project directory:

```bash
cd SmartStay
```

---

### 2. Create a Virtual Environment

Windows:

```bash
python -m venv myenv
```

Activate it:

```bash
myenv\Scripts\activate
```

Linux/macOS:

```bash
python3 -m venv myenv
source myenv/bin/activate
```

---

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4. Start the FastAPI Server

```bash
uvicorn app:app --reload
```

The API will start at:

```text
http://127.0.0.1:8000
```

---

### 5. Open the Application

Open the frontend in your browser or use the configured local application URL.

The FastAPI documentation is available at:

```text
http://127.0.0.1:8000/docs
```

FastAPI automatically provides an interactive Swagger UI for testing the API.

---

## 🔌 API

### Prediction Endpoint

```http
POST /predict
```

The endpoint receives the listing information and returns the predicted room type.

### Example Request

```json
{
  "latitude": 40.7128,
  "longitude": -74.0060,
  "borough": "Manhattan",
  "neighbourhood": "Midtown",
  "price": 150,
  "minimum_nights": 2,
  "availability_365": 250,
  "number_of_reviews": 100,
  "reviews_per_month": 2.5,
  "calculated_host_listings_count": 3
}
```

### Example Response

```json
{
  "prediction": "Entire home/apt",
  "confidence": 0.92
}
```

> The exact JSON field names should match your current FastAPI implementation.

---

## 🧪 Model Development Process

The Machine Learning pipeline follows these major steps:

### 1. Data Collection

The Airbnb NYC dataset was used as the source of listing information.

### 2. Data Cleaning

The dataset was inspected and cleaned to handle:

* Missing values
* Incorrect data types
* Unnecessary columns
* Duplicate or inconsistent values
* Categorical variables

### 3. Exploratory Data Analysis

EDA was performed to understand:

* Feature distributions
* Relationships between variables
* Room-type distribution
* Price patterns
* Geographic patterns
* Correlations between numerical variables

### 4. Feature Engineering

Relevant features were selected and transformed into a format suitable for Machine Learning.

### 5. Encoding

Categorical features such as:

```text
borough
neighbourhood
```

were transformed into numerical representations before model training.

### 6. Model Training

A Random Forest Classifier was trained on the processed dataset.

### 7. Model Evaluation

The trained model was evaluated using classification metrics such as:

* Accuracy
* Precision
* Recall
* F1-score
* Confusion Matrix

### 8. Model Serialization

The trained model/pipeline was saved using Joblib so that it could be loaded by the FastAPI backend without retraining.

### 9. API Integration

FastAPI loads the trained model and exposes the `/predict` endpoint.

### 10. Deployment

The application was deployed to Render and connected to the web interface.

---

## ☁️ Deployment

SmartStay is deployed using **Render**.

### Production URL

https://smartstay-1-ny6n.onrender.com

The deployed application allows users to interact with the Machine Learning model without installing Python or configuring the project locally.

---

## 🔐 Environment & Security

Sensitive information should **never be committed to GitHub**.

For example:

```text
.env
*.env
__pycache__/
*.pyc
venv/
myenv/
```

These should be added to `.gitignore`.

---

## 🚧 Future Improvements

Possible future improvements include:

* [ ] Add user authentication
* [ ] Add more detailed prediction explanations
* [ ] Improve model accuracy through hyperparameter tuning
* [ ] Compare Random Forest with XGBoost, Gradient Boosting and other classifiers
* [ ] Add model performance dashboard
* [ ] Add more Airbnb features
* [ ] Add interactive location/map visualization
* [ ] Improve mobile responsiveness
* [ ] Add automated model retraining
* [ ] Add CI/CD pipeline
* [ ] Add comprehensive API testing
* [ ] Add prediction history

---

## 🎓 Learning Outcomes

Through this project, the following concepts were implemented:

* Data preprocessing
* Exploratory Data Analysis
* Feature engineering
* Categorical encoding
* Classification
* Random Forest
* Model evaluation
* Model serialization using Joblib
* REST API development
* FastAPI
* Pydantic data validation
* Frontend-to-backend communication
* API integration
* Cloud deployment
* Git and GitHub

---

## 📌 Project Highlights

| Component     | Implementation              |
| ------------- | --------------------------- |
| Problem       | Airbnb room type prediction |
| Dataset       | NYC Airbnb listings         |
| ML Type       | Supervised Learning         |
| Task          | Classification              |
| Model         | Random Forest               |
| Backend       | FastAPI                     |
| Frontend      | HTML/CSS/JavaScript         |
| Deployment    | Render                      |
| Model Serving | FastAPI                     |
| API           | `/predict`                  |
| Status        | 🚀 Deployed                 |

---

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

### Fork the repository

```bash
git clone https://github.com/anshu0089r/SmartStay.git
```

### Create a feature branch

```bash
git checkout -b feature/your-feature
```

### Commit your changes

```bash
git add .
git commit -m "Add new feature"
```

### Push your branch

```bash
git push origin feature/your-feature
```

Then create a Pull Request.

---

## 📄 License

This project is intended for educational and portfolio purposes.

If you decide to publish it under a specific open-source license, add the corresponding `LICENSE` file to the repository.

---

## 👨‍💻 Author

### Anshu Raj

**B.Tech — Computer Science & Engineering (Data Science)**

Interested in:

* Machine Learning
* Data Science
* Python
* FastAPI
* Data Analytics
* Web Development

### 🔗 Project Links

🌐 **Live Demo:**
https://smartstay-1-ny6n.onrender.com

💻 **GitHub:**
https://github.com/anshu0089r/SmartStay

---

## ⭐ Show Your Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

<p align="center">
  Made with ❤️ using Python, Machine Learning & FastAPI
</p>
