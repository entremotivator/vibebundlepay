# BundlPay Dashboard - Streamlit Application

A comprehensive financial dashboard with live Google Sheets integration, data management capabilities, and AI chatbot functionality.

## 🌟 Features

### 📊 Dashboard Overview
- **Real-time Metrics**: Total bills, payments, active vendors, and spending amounts
- **Interactive Charts**: Bills by status (pie chart) and monthly spending trends (line chart)
- **Recent Activity**: Latest bills and payments at a glance
- **Beautiful UI**: Light blue theme with colorful, professional design

### 📄 Bills Management
- **CRUD Operations**: Create, read, update, and delete bills
- **Live Data Editing**: Interactive data table with inline editing
- **Search & Filter**: Search by vendor, invoice number, or description
- **Status Filtering**: Filter by bill status (pending, approved, processing, completed, rejected)
- **Category Filtering**: Filter by expense categories
- **Google Sheets Sync**: Automatic synchronization with Google Sheets

### 💳 Payments Tracking
- **Payment Management**: Track incoming and outgoing payments
- **Analytics**: Total outgoing, incoming, and net cash flow metrics
- **Payment Methods**: Support for ACH, Credit Card, Wire Transfer, and Check
- **Status Tracking**: Monitor payment status (completed, processing, scheduled, failed)
- **Live Editing**: Modify payment records directly in the interface

### 🏢 Vendors Management
- **Vendor Database**: Comprehensive vendor information management
- **Contact Details**: Email, phone, address, and website information
- **Performance Tracking**: Total spent, payment terms, and vendor ratings
- **Status Management**: Active/inactive vendor status
- **Category Organization**: Organize vendors by business categories

### 👥 Admin Users
- **User Directory**: View all admin users and their roles
- **Department Organization**: Users organized by departments
- **Permission Management**: View user permissions and access levels
- **Activity Tracking**: Last login and account status information

### 📈 Business Insights
- **Key Metrics**: Total spend, active vendors, payment success rate, cost savings
- **Category Analysis**: Spending breakdown by business categories
- **Performance Indicators**: Processing times, approval times, and efficiency metrics
- **Trend Analysis**: Visual representation of business performance

### 🤖 AI Assistant
- **Webhook Integration**: Connect to external chatbot services
- **Chat Interface**: Interactive chat with message history
- **Webhook Configuration**: Easy setup for external AI services
- **Real-time Communication**: Send and receive messages through public webhooks

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- pip package manager
- Internet connection for Google Sheets integration

### Installation

1. **Clone or download the project files**
   ```bash
   cd streamlit_dashboard
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   streamlit run app.py
   ```

4. **Access the dashboard**
   - Open your browser and navigate to `http://localhost:8501`
   - The dashboard will load with the default light blue theme

## 🔧 Configuration

### Google Sheets Integration

The dashboard is pre-configured to work with the following Google Sheets:

- **Payments**: `https://docs.google.com/spreadsheets/d/1JpY7MpBfwowh6ugIz6edolhXAkh2tn-VWqHv61y8nnA/edit?usp=sharing`
- **Vendors**: `https://docs.google.com/spreadsheets/d/1yRB9Xdht4iLYx3XS5162WGiTd4cw4exwgJOEoFSs_4Q/edit?usp=sharing`
- **Bills**: `https://docs.google.com/spreadsheets/d/1r-qs41tGJoFV_LLLYOk_e5FUAQCLq79ypX_sSVq34ms/edit?usp=sharing`

#### Setting up Google Sheets API (Optional)

For full Google Sheets integration, you'll need to:

1. Create a Google Cloud Project
2. Enable the Google Sheets API
3. Create service account credentials
4. Add credentials to Streamlit secrets

**Note**: The dashboard works with local CSV files as fallback when Google Sheets API is not configured.

### Chatbot Webhook Configuration

1. Navigate to the **AI Assistant** section
2. Expand the **Webhook Configuration** panel
3. Enter your webhook URL (e.g., `https://your-chatbot-service.com/webhook`)
4. Click **Test Webhook** to verify connectivity
5. Start chatting with your AI assistant

## 📁 Project Structure

```
streamlit_dashboard/
├── app.py                 # Main Streamlit application
├── requirements.txt       # Python dependencies
├── README.md             # This documentation
├── data/                 # CSV data files
│   ├── bills.csv
│   ├── payments.csv
│   ├── vendors.csv
│   ├── admin-users.csv
│   └── insights.csv
└── utils/                # Utility modules
    ├── __init__.py
    ├── data_manager.py   # Data management utilities
    └── sheets_handler.py # Google Sheets integration
```

## 🎨 UI Features

### Theme
- **Primary Color**: Light blue (#2196f3)
- **Background**: Gradient from light blue to white
- **Cards**: White background with subtle shadows
- **Sidebar**: Blue gradient with white text

### Responsive Design
- **Desktop**: Full-width layout with sidebar navigation
- **Mobile**: Collapsible sidebar for mobile-friendly experience
- **Charts**: Interactive Plotly charts with zoom and pan capabilities

### Data Tables
- **Interactive Editing**: Click to edit cells directly
- **Column Configuration**: Formatted numbers, dropdowns, and text fields
- **Export Options**: Download data as CSV
- **Search**: Real-time search across all columns

## 🔄 Data Synchronization

### Local Storage
- All data is stored locally in CSV files in the `data/` directory
- Changes are immediately saved to local files
- Provides offline functionality when Google Sheets is unavailable

### Google Sheets Sync
- **Automatic Sync**: Changes are automatically pushed to Google Sheets
- **Fallback Mode**: Works with local CSV files when API is unavailable
- **Error Handling**: Graceful degradation with user notifications

## 🛠️ Customization

### Adding New Data Sources
1. Add CSV file to the `data/` directory
2. Update `data_manager.py` to include the new data source
3. Add Google Sheets URL to the `sheet_urls` dictionary
4. Create new UI section in `app.py`

### Modifying the Theme
1. Update the CSS in the `st.markdown()` section of `app.py`
2. Modify color variables and styling as needed
3. Restart the application to see changes

### Adding New Features
1. Create new functions in `app.py` for additional pages
2. Add navigation items to the sidebar menu
3. Implement data handling in `data_manager.py` if needed

## 🚨 Troubleshooting

### Common Issues

1. **Import Errors**
   - Ensure all dependencies are installed: `pip install -r requirements.txt`
   - Check Python version compatibility (3.11+)

2. **Google Sheets Not Loading**
   - Verify internet connection
   - Check Google Sheets URLs are accessible
   - Ensure proper API credentials (if configured)

3. **Data Not Saving**
   - Check file permissions in the `data/` directory
   - Verify CSV files are not locked by other applications

4. **Webhook Not Working**
   - Verify webhook URL is accessible
   - Check webhook endpoint accepts POST requests
   - Ensure proper JSON payload format

### Performance Tips

1. **Large Datasets**: For datasets with >1000 records, consider pagination
2. **Chart Performance**: Limit data points in charts for better performance
3. **Memory Usage**: Restart the application periodically for long-running sessions

## 📞 Support

For technical support or feature requests:

1. Check the troubleshooting section above
2. Verify all dependencies are correctly installed
3. Ensure data files are properly formatted
4. Test with sample data to isolate issues

## 🔒 Security Notes

- **Local Data**: All data is processed locally for privacy
- **API Keys**: Store Google Sheets credentials securely
- **Webhook URLs**: Use HTTPS endpoints for secure communication
- **Access Control**: Consider implementing authentication for production use

## 📈 Future Enhancements

Potential improvements for future versions:

1. **User Authentication**: Multi-user support with role-based access
2. **Advanced Analytics**: Machine learning insights and predictions
3. **Mobile App**: Native mobile application
4. **API Integration**: Connect to accounting software (QuickBooks, Xero)
5. **Automated Workflows**: Email notifications and approval workflows
6. **Data Export**: PDF reports and advanced export options

---

**Version**: 1.0.0  
**Last Updated**: August 2025  
**Compatibility**: Streamlit 1.49.0+, Python 3.11+

