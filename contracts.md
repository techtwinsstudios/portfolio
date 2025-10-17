# Tech Twins Portfolio - Backend Integration Contract

## Contact Form Integration

### Mock Data (Frontend - To Remove)
- **Location**: `ContactSection.jsx` - localStorage implementation
- **Current Behavior**: Stores contact submissions in browser localStorage
- **To Replace**: Remove localStorage logic, connect to backend API

### Backend Implementation

#### MongoDB Model
```python
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
```

#### API Endpoint
- **Route**: `POST /api/contact`
- **Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```
- **Response**:
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "message": "string",
  "timestamp": "ISO datetime string"
}
```

#### Get Contacts Endpoint (Optional - for admin view)
- **Route**: `GET /api/contacts`
- **Response**: Array of all contact submissions

### Frontend Integration

#### Changes Required in `ContactSection.jsx`
1. Remove localStorage logic from `handleSubmit`
2. Add axios POST request to `/api/contact`
3. Handle success/error responses
4. Show appropriate feedback messages

#### API Integration Code
```javascript
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  } catch (error) {
    console.error('Error submitting contact form:', error);
    // Show error message
  }
};
```

### Testing Checklist
- [ ] Backend endpoint accepts POST requests
- [ ] Data is saved to MongoDB correctly
- [ ] Frontend successfully submits form
- [ ] Success message displays after submission
- [ ] Form clears after successful submission
- [ ] Error handling works for failed submissions
