"""
Streamlit Dashboard with Live Google Sheets Integration
Main application file
"""

import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import requests
import json
from datetime import datetime, timedelta
from streamlit_option_menu import option_menu
from streamlit_chat import message
import sys
import os

# Add utils to path
sys.path.append(os.path.join(os.path.dirname(__file__), 'utils'))
try:
    from data_manager import data_manager
except ImportError:
    # Fallback for import issues
    import pandas as pd
    
    class FallbackDataManager:
        def __init__(self):
            self.data_dir = "/home/ubuntu/streamlit_dashboard/data"
        
        def load_data(self, table_name, force_refresh=False):
            try:
                csv_path = os.path.join(self.data_dir, f"{table_name}.csv")
                if os.path.exists(csv_path):
                    return pd.read_csv(csv_path)
                return pd.DataFrame()
            except:
                return pd.DataFrame()
        
        def save_data(self, table_name, data, sync_to_sheets=True):
            try:
                csv_path = os.path.join(self.data_dir, f"{table_name}.csv")
                data.to_csv(csv_path, index=False)
                st.success(f"✅ Data saved to {table_name}")
                return True
            except Exception as e:
                st.error(f"Failed to save data: {str(e)}")
                return False
        
        def add_record(self, table_name, record, sync_to_sheets=True):
            try:
                df = self.load_data(table_name)
                if 'id' not in record or not record['id']:
                    if not df.empty and 'id' in df.columns:
                        record['id'] = df['id'].max() + 1
                    else:
                        record['id'] = 1
                new_row = pd.DataFrame([record])
                df = pd.concat([df, new_row], ignore_index=True)
                return self.save_data(table_name, df, sync_to_sheets)
            except Exception as e:
                st.error(f"Failed to add record: {str(e)}")
                return False
        
        def search_records(self, table_name, search_term, columns=None):
            try:
                df = self.load_data(table_name)
                if df.empty or not search_term:
                    return df
                if columns is None:
                    columns = df.select_dtypes(include=['object']).columns.tolist()
                mask = pd.Series([False] * len(df))
                for column in columns:
                    if column in df.columns:
                        mask |= df[column].astype(str).str.contains(search_term, case=False, na=False)
                return df[mask]
            except:
                return pd.DataFrame()
    
    data_manager = FallbackDataManager()

# Page configuration
st.set_page_config(
    page_title="BundlPay Dashboard",
    page_icon="💳",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for light blue theme
st.markdown("""
<style>
    .main {
        background: linear-gradient(135deg, #e3f2fd 0%, #f0f8ff 100%);
    }
    
    .stSidebar {
        background: linear-gradient(180deg, #2196f3 0%, #1976d2 100%);
    }
    
    .stSidebar .stSelectbox label, .stSidebar .stRadio label {
        color: white !important;
        font-weight: bold;
    }
    
    .metric-card {
        background: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        border-left: 5px solid #2196f3;
        margin: 10px 0;
    }
    
    .metric-value {
        font-size: 2.5rem;
        font-weight: bold;
        color: #1976d2;
    }
    
    .metric-label {
        font-size: 1rem;
        color: #666;
        margin-bottom: 5px;
    }
    
    .status-pending {
        background-color: #fff3cd;
        color: #856404;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .status-approved {
        background-color: #d4edda;
        color: #155724;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .status-completed {
        background-color: #d1ecf1;
        color: #0c5460;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .status-rejected {
        background-color: #f8d7da;
        color: #721c24;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .chat-container {
        background: white;
        border-radius: 10px;
        padding: 20px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        height: 500px;
        overflow-y: auto;
    }
    
    .data-table {
        background: white;
        border-radius: 10px;
        padding: 20px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
</style>
""", unsafe_allow_html=True)

def create_metric_card(label, value, delta=None):
    """Create a styled metric card"""
    delta_html = ""
    if delta:
        color = "green" if delta > 0 else "red"
        delta_html = f'<div style="color: {color}; font-size: 0.9rem;">{"+" if delta > 0 else ""}{delta}%</div>'
    
    return f"""
    <div class="metric-card">
        <div class="metric-label">{label}</div>
        <div class="metric-value">{value}</div>
        {delta_html}
    </div>
    """

def format_status(status):
    """Format status with colored badges"""
    return f'<span class="status-{status.lower()}">{status.upper()}</span>'

def dashboard_overview():
    """Dashboard overview page"""
    st.title("📊 Dashboard Overview")
    
    # Load data
    bills_df = data_manager.load_data('bills')
    payments_df = data_manager.load_data('payments')
    vendors_df = data_manager.load_data('vendors')
    insights_df = data_manager.load_data('insights')
    
    # Key metrics row
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        total_bills = len(bills_df) if not bills_df.empty else 0
        st.markdown(create_metric_card("Total Bills", total_bills), unsafe_allow_html=True)
    
    with col2:
        total_payments = len(payments_df) if not payments_df.empty else 0
        st.markdown(create_metric_card("Total Payments", total_payments), unsafe_allow_html=True)
    
    with col3:
        active_vendors = len(vendors_df[vendors_df['status'] == 'active']) if not vendors_df.empty else 0
        st.markdown(create_metric_card("Active Vendors", active_vendors), unsafe_allow_html=True)
    
    with col4:
        if not bills_df.empty and 'amount' in bills_df.columns:
            total_amount = bills_df['amount'].sum()
            st.markdown(create_metric_card("Total Amount", f"${total_amount:,.2f}"), unsafe_allow_html=True)
        else:
            st.markdown(create_metric_card("Total Amount", "$0.00"), unsafe_allow_html=True)
    
    # Charts row
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("📈 Bills by Status")
        if not bills_df.empty and 'status' in bills_df.columns:
            status_counts = bills_df['status'].value_counts()
            fig = px.pie(
                values=status_counts.values,
                names=status_counts.index,
                title="Bills Distribution by Status",
                color_discrete_sequence=['#2196f3', '#4caf50', '#ff9800', '#f44336', '#9c27b0']
            )
            fig.update_layout(
                plot_bgcolor='rgba(0,0,0,0)',
                paper_bgcolor='rgba(0,0,0,0)',
                font=dict(color='#333')
            )
            st.plotly_chart(fig, use_container_width=True)
        else:
            st.info("No bills data available")
    
    with col2:
        st.subheader("💰 Monthly Spending Trend")
        if not payments_df.empty and 'amount' in payments_df.columns and 'date' in payments_df.columns:
            payments_df['date'] = pd.to_datetime(payments_df['date'])
            monthly_spending = payments_df.groupby(payments_df['date'].dt.to_period('M'))['amount'].sum()
            
            fig = px.line(
                x=monthly_spending.index.astype(str),
                y=monthly_spending.values,
                title="Monthly Spending Trend",
                labels={'x': 'Month', 'y': 'Amount ($)'}
            )
            fig.update_traces(line_color='#2196f3', line_width=3)
            fig.update_layout(
                plot_bgcolor='rgba(0,0,0,0)',
                paper_bgcolor='rgba(0,0,0,0)',
                font=dict(color='#333')
            )
            st.plotly_chart(fig, use_container_width=True)
        else:
            st.info("No payments data available")
    
    # Recent activity
    st.subheader("🕒 Recent Activity")
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.write("**Recent Bills**")
        if not bills_df.empty:
            recent_bills = bills_df.head(5)[['vendor', 'amount', 'status', 'dueDate']]
            st.dataframe(recent_bills, use_container_width=True)
        else:
            st.info("No recent bills")
    
    with col2:
        st.write("**Recent Payments**")
        if not payments_df.empty:
            recent_payments = payments_df.head(5)[['vendor', 'amount', 'status', 'date']]
            st.dataframe(recent_payments, use_container_width=True)
        else:
            st.info("No recent payments")

def bills_management():
    """Bills management page"""
    st.title("📄 Bills Management")
    
    # Load bills data
    bills_df = data_manager.load_data('bills')
    
    # Action buttons
    col1, col2, col3 = st.columns([1, 1, 2])
    
    with col1:
        if st.button("🔄 Refresh Data", type="primary"):
            bills_df = data_manager.load_data('bills', force_refresh=True)
            st.success("Data refreshed!")
    
    with col2:
        if st.button("➕ Add New Bill"):
            st.session_state.show_add_bill = True
    
    # Add new bill form
    if st.session_state.get('show_add_bill', False):
        with st.expander("Add New Bill", expanded=True):
            with st.form("add_bill_form"):
                col1, col2 = st.columns(2)
                
                with col1:
                    vendor = st.text_input("Vendor Name")
                    amount = st.number_input("Amount", min_value=0.0, format="%.2f")
                    due_date = st.date_input("Due Date")
                    invoice_number = st.text_input("Invoice Number")
                
                with col2:
                    category = st.selectbox("Category", [
                        "Software & Subscriptions",
                        "Infrastructure",
                        "Office Supplies",
                        "Marketing",
                        "Travel",
                        "Other"
                    ])
                    status = st.selectbox("Status", ["pending", "approved", "processing", "completed", "rejected"])
                    description = st.text_area("Description")
                
                if st.form_submit_button("Add Bill"):
                    new_bill = {
                        'vendor': vendor,
                        'amount': amount,
                        'dueDate': due_date.strftime('%Y-%m-%d'),
                        'status': status,
                        'invoiceNumber': invoice_number,
                        'category': category,
                        'description': description,
                        'uploadDate': datetime.now().strftime('%Y-%m-%d')
                    }
                    
                    if data_manager.add_record('bills', new_bill):
                        st.success("Bill added successfully!")
                        st.session_state.show_add_bill = False
                        st.rerun()
    
    # Search and filter
    col1, col2, col3 = st.columns(3)
    
    with col1:
        search_term = st.text_input("🔍 Search bills", placeholder="Search by vendor, invoice, etc.")
    
    with col2:
        status_filter = st.selectbox("Filter by Status", ["All"] + list(bills_df['status'].unique()) if not bills_df.empty else ["All"])
    
    with col3:
        category_filter = st.selectbox("Filter by Category", ["All"] + list(bills_df['category'].unique()) if not bills_df.empty else ["All"])
    
    # Apply filters
    filtered_df = bills_df.copy() if not bills_df.empty else pd.DataFrame()
    
    if not filtered_df.empty:
        if search_term:
            filtered_df = data_manager.search_records('bills', search_term)
        
        if status_filter != "All":
            filtered_df = filtered_df[filtered_df['status'] == status_filter]
        
        if category_filter != "All":
            filtered_df = filtered_df[filtered_df['category'] == category_filter]
    
    # Display bills table
    if not filtered_df.empty:
        st.subheader(f"Bills ({len(filtered_df)} records)")
        
        # Make the dataframe editable
        edited_df = st.data_editor(
            filtered_df,
            use_container_width=True,
            num_rows="dynamic",
            column_config={
                "amount": st.column_config.NumberColumn(
                    "Amount",
                    format="$%.2f"
                ),
                "status": st.column_config.SelectboxColumn(
                    "Status",
                    options=["pending", "approved", "processing", "completed", "rejected"]
                ),
                "dueDate": st.column_config.TextColumn("Due Date")
            }
        )
        
        # Save changes button
        if st.button("💾 Save Changes"):
            if data_manager.save_data('bills', edited_df):
                st.success("Changes saved successfully!")
                st.rerun()
    else:
        st.info("No bills found matching the current filters.")

def payments_tracking():
    """Payments tracking page"""
    st.title("💳 Payments Tracking")
    
    # Load payments data
    payments_df = data_manager.load_data('payments')
    
    # Action buttons
    col1, col2, col3 = st.columns([1, 1, 2])
    
    with col1:
        if st.button("🔄 Refresh Data", type="primary"):
            payments_df = data_manager.load_data('payments', force_refresh=True)
            st.success("Data refreshed!")
    
    with col2:
        if st.button("➕ Add New Payment"):
            st.session_state.show_add_payment = True
    
    # Add new payment form
    if st.session_state.get('show_add_payment', False):
        with st.expander("Add New Payment", expanded=True):
            with st.form("add_payment_form"):
                col1, col2 = st.columns(2)
                
                with col1:
                    payment_type = st.selectbox("Type", ["outgoing", "incoming"])
                    vendor = st.text_input("Vendor/Source")
                    amount = st.number_input("Amount", min_value=0.0, format="%.2f")
                    payment_date = st.date_input("Payment Date")
                
                with col2:
                    status = st.selectbox("Status", ["completed", "processing", "scheduled", "failed"])
                    method = st.selectbox("Method", ["ACH", "Credit Card", "Wire Transfer", "Check"])
                    reference = st.text_input("Reference Number")
                    description = st.text_area("Description")
                
                if st.form_submit_button("Add Payment"):
                    new_payment = {
                        'type': payment_type,
                        'vendor': vendor,
                        'amount': amount,
                        'date': payment_date.strftime('%Y-%m-%d'),
                        'status': status,
                        'method': method,
                        'reference': reference,
                        'description': description
                    }
                    
                    if data_manager.add_record('payments', new_payment):
                        st.success("Payment added successfully!")
                        st.session_state.show_add_payment = False
                        st.rerun()
    
    # Payment analytics
    if not payments_df.empty:
        col1, col2, col3 = st.columns(3)
        
        with col1:
            total_outgoing = payments_df[payments_df['type'] == 'outgoing']['amount'].sum()
            st.markdown(create_metric_card("Total Outgoing", f"${total_outgoing:,.2f}"), unsafe_allow_html=True)
        
        with col2:
            total_incoming = payments_df[payments_df['type'] == 'incoming']['amount'].sum()
            st.markdown(create_metric_card("Total Incoming", f"${total_incoming:,.2f}"), unsafe_allow_html=True)
        
        with col3:
            net_flow = total_incoming - total_outgoing
            st.markdown(create_metric_card("Net Cash Flow", f"${net_flow:,.2f}"), unsafe_allow_html=True)
    
    # Search and filter
    col1, col2 = st.columns(2)
    
    with col1:
        search_term = st.text_input("🔍 Search payments", placeholder="Search by vendor, reference, etc.")
    
    with col2:
        type_filter = st.selectbox("Filter by Type", ["All", "outgoing", "incoming"])
    
    # Apply filters
    filtered_df = payments_df.copy() if not payments_df.empty else pd.DataFrame()
    
    if not filtered_df.empty:
        if search_term:
            filtered_df = data_manager.search_records('payments', search_term)
        
        if type_filter != "All":
            filtered_df = filtered_df[filtered_df['type'] == type_filter]
    
    # Display payments table
    if not filtered_df.empty:
        st.subheader(f"Payments ({len(filtered_df)} records)")
        
        edited_df = st.data_editor(
            filtered_df,
            use_container_width=True,
            num_rows="dynamic",
            column_config={
                "amount": st.column_config.NumberColumn(
                    "Amount",
                    format="$%.2f"
                ),
                "type": st.column_config.SelectboxColumn(
                    "Type",
                    options=["outgoing", "incoming"]
                ),
                "status": st.column_config.SelectboxColumn(
                    "Status",
                    options=["completed", "processing", "scheduled", "failed"]
                ),
                "date": st.column_config.TextColumn("Date")
            }
        )
        
        if st.button("💾 Save Changes"):
            if data_manager.save_data('payments', edited_df):
                st.success("Changes saved successfully!")
                st.rerun()
    else:
        st.info("No payments found matching the current filters.")

def vendors_management():
    """Vendors management page"""
    st.title("🏢 Vendors Management")
    
    # Load vendors data
    vendors_df = data_manager.load_data('vendors')
    
    # Action buttons
    col1, col2 = st.columns([1, 1])
    
    with col1:
        if st.button("🔄 Refresh Data", type="primary"):
            vendors_df = data_manager.load_data('vendors', force_refresh=True)
            st.success("Data refreshed!")
    
    with col2:
        if st.button("➕ Add New Vendor"):
            st.session_state.show_add_vendor = True
    
    # Add new vendor form
    if st.session_state.get('show_add_vendor', False):
        with st.expander("Add New Vendor", expanded=True):
            with st.form("add_vendor_form"):
                col1, col2 = st.columns(2)
                
                with col1:
                    name = st.text_input("Vendor Name")
                    category = st.selectbox("Category", [
                        "Software & Subscriptions",
                        "Infrastructure",
                        "Office Supplies",
                        "Marketing",
                        "Professional Services",
                        "Other"
                    ])
                    email = st.text_input("Email")
                    phone = st.text_input("Phone")
                
                with col2:
                    website = st.text_input("Website")
                    address = st.text_area("Address")
                    status = st.selectbox("Status", ["active", "inactive"])
                    payment_terms = st.selectbox("Payment Terms", ["Net 15", "Net 30", "Net 45", "Net 60"])
                
                if st.form_submit_button("Add Vendor"):
                    new_vendor = {
                        'name': name,
                        'category': category,
                        'email': email,
                        'phone': phone,
                        'website': website,
                        'address': address,
                        'status': status,
                        'paymentTerms': payment_terms,
                        'totalSpent': 0.0,
                        'rating': 0
                    }
                    
                    if data_manager.add_record('vendors', new_vendor):
                        st.success("Vendor added successfully!")
                        st.session_state.show_add_vendor = False
                        st.rerun()
    
    # Search and filter
    col1, col2 = st.columns(2)
    
    with col1:
        search_term = st.text_input("🔍 Search vendors", placeholder="Search by name, category, etc.")
    
    with col2:
        status_filter = st.selectbox("Filter by Status", ["All", "active", "inactive"])
    
    # Apply filters
    filtered_df = vendors_df.copy() if not vendors_df.empty else pd.DataFrame()
    
    if not filtered_df.empty:
        if search_term:
            filtered_df = data_manager.search_records('vendors', search_term)
        
        if status_filter != "All":
            filtered_df = filtered_df[filtered_df['status'] == status_filter]
    
    # Display vendors table
    if not filtered_df.empty:
        st.subheader(f"Vendors ({len(filtered_df)} records)")
        
        edited_df = st.data_editor(
            filtered_df,
            use_container_width=True,
            num_rows="dynamic",
            column_config={
                "totalSpent": st.column_config.NumberColumn(
                    "Total Spent",
                    format="$%.2f"
                ),
                "status": st.column_config.SelectboxColumn(
                    "Status",
                    options=["active", "inactive"]
                ),
                "rating": st.column_config.NumberColumn(
                    "Rating",
                    min_value=0,
                    max_value=5,
                    step=1
                )
            }
        )
        
        if st.button("💾 Save Changes"):
            if data_manager.save_data('vendors', edited_df):
                st.success("Changes saved successfully!")
                st.rerun()
    else:
        st.info("No vendors found matching the current filters.")

def admin_users():
    """Admin users management page"""
    st.title("👥 Admin Users")
    
    # Load admin users data
    users_df = data_manager.load_data('admin-users')
    
    if not users_df.empty:
        st.subheader(f"Admin Users ({len(users_df)} users)")
        
        # Search functionality
        search_term = st.text_input("🔍 Search users", placeholder="Search by name, email, role, etc.")
        
        if search_term:
            filtered_df = data_manager.search_records('admin-users', search_term)
        else:
            filtered_df = users_df
        
        # Display users table
        st.dataframe(
            filtered_df,
            use_container_width=True,
            column_config={
                "status": st.column_config.SelectboxColumn(
                    "Status",
                    options=["active", "inactive"]
                ),
                "lastLogin": st.column_config.DatetimeColumn("Last Login")
            }
        )
    else:
        st.info("No admin users data available.")

def insights_dashboard():
    """Insights dashboard page"""
    st.title("📊 Business Insights")
    
    # Load insights data
    insights_df = data_manager.load_data('insights')
    
    if not insights_df.empty:
        # Key insights metrics
        col1, col2, col3, col4 = st.columns(4)
        
        metrics = insights_df.set_index('metric')
        
        with col1:
            if 'Total Spend' in metrics.index:
                value = metrics.loc['Total Spend', 'value']
                change = metrics.loc['Total Spend', 'change']
                st.markdown(create_metric_card("Total Spend", f"${value:,.0f}", change), unsafe_allow_html=True)
        
        with col2:
            if 'Active Vendors' in metrics.index:
                value = metrics.loc['Active Vendors', 'value']
                change = metrics.loc['Active Vendors', 'change']
                st.markdown(create_metric_card("Active Vendors", f"{value}", change), unsafe_allow_html=True)
        
        with col3:
            if 'Payment Success Rate' in metrics.index:
                value = metrics.loc['Payment Success Rate', 'value']
                change = metrics.loc['Payment Success Rate', 'change']
                st.markdown(create_metric_card("Success Rate", f"{value}%", change), unsafe_allow_html=True)
        
        with col4:
            if 'Cost Savings' in metrics.index:
                value = metrics.loc['Cost Savings', 'value']
                change = metrics.loc['Cost Savings', 'change']
                st.markdown(create_metric_card("Cost Savings", f"${value:,.0f}", change), unsafe_allow_html=True)
        
        # Category spending chart
        st.subheader("💰 Spending by Category")
        category_data = insights_df[insights_df['category'] == 'category']
        
        if not category_data.empty:
            fig = px.bar(
                category_data,
                x='metric',
                y='value',
                title="Monthly Spending by Category",
                color='value',
                color_continuous_scale='Blues'
            )
            fig.update_layout(
                plot_bgcolor='rgba(0,0,0,0)',
                paper_bgcolor='rgba(0,0,0,0)',
                font=dict(color='#333')
            )
            st.plotly_chart(fig, use_container_width=True)
        
        # Performance metrics
        st.subheader("⚡ Performance Metrics")
        performance_data = insights_df[insights_df['category'] == 'efficiency']
        
        if not performance_data.empty:
            col1, col2 = st.columns(2)
            
            with col1:
                for _, row in performance_data.iterrows():
                    st.metric(
                        label=row['metric'],
                        value=f"{row['value']}{' hrs' if 'Time' in row['metric'] else ' sec' if 'Processing' in row['metric'] else ''}",
                        delta=f"{row['change']}%"
                    )
    else:
        st.info("No insights data available.")

def chatbot_section():
    """Chatbot section with webhook integration"""
    st.title("🤖 AI Assistant")
    
    # Webhook configuration
    with st.expander("⚙️ Webhook Configuration"):
        webhook_url = st.text_input(
            "Webhook URL",
            value=st.session_state.get('webhook_url', ''),
            placeholder="https://your-webhook-endpoint.com/chat"
        )
        
        if st.button("Test Webhook"):
            if webhook_url:
                try:
                    test_payload = {
                        "message": "Test connection",
                        "user_id": "dashboard_user",
                        "timestamp": datetime.now().isoformat()
                    }
                    response = requests.post(webhook_url, json=test_payload, timeout=10)
                    if response.status_code == 200:
                        st.success("✅ Webhook connection successful!")
                    else:
                        st.error(f"❌ Webhook test failed: {response.status_code}")
                except Exception as e:
                    st.error(f"❌ Webhook test failed: {str(e)}")
            else:
                st.warning("Please enter a webhook URL")
        
        st.session_state.webhook_url = webhook_url
    
    # Chat interface
    st.subheader("💬 Chat with AI Assistant")
    
    # Initialize chat history
    if 'chat_history' not in st.session_state:
        st.session_state.chat_history = []
    
    # Chat container
    chat_container = st.container()
    
    with chat_container:
        # Display chat history
        for i, chat in enumerate(st.session_state.chat_history):
            if chat['type'] == 'user':
                message(chat['message'], is_user=True, key=f"user_{i}")
            else:
                message(chat['message'], key=f"bot_{i}")
    
    # Chat input
    user_input = st.text_input("Type your message here...", key="chat_input")
    
    col1, col2 = st.columns([1, 4])
    
    with col1:
        send_button = st.button("Send", type="primary")
    
    if send_button and user_input:
        # Add user message to history
        st.session_state.chat_history.append({
            'type': 'user',
            'message': user_input,
            'timestamp': datetime.now()
        })
        
        # Send to webhook if configured
        if webhook_url:
            try:
                payload = {
                    "message": user_input,
                    "user_id": "dashboard_user",
                    "timestamp": datetime.now().isoformat(),
                    "context": {
                        "page": "dashboard",
                        "session_id": st.session_state.get('session_id', 'unknown')
                    }
                }
                
                response = requests.post(webhook_url, json=payload, timeout=30)
                
                if response.status_code == 200:
                    bot_response = response.json().get('response', 'No response from webhook')
                else:
                    bot_response = f"Error: Webhook returned status {response.status_code}"
                    
            except Exception as e:
                bot_response = f"Error connecting to webhook: {str(e)}"
        else:
            bot_response = "Webhook not configured. Please set up a webhook URL to enable AI responses."
        
        # Add bot response to history
        st.session_state.chat_history.append({
            'type': 'bot',
            'message': bot_response,
            'timestamp': datetime.now()
        })
        
        # Clear input and rerun
        st.rerun()
    
    # Clear chat history
    if st.button("🗑️ Clear Chat History"):
        st.session_state.chat_history = []
        st.rerun()

def main():
    """Main application function"""
    
    # Sidebar navigation
    with st.sidebar:
        st.title("🏦 BundlPay Dashboard")
        
        selected = option_menu(
            menu_title=None,
            options=[
                "Dashboard",
                "Bills",
                "Payments", 
                "Vendors",
                "Admin Users",
                "Insights",
                "AI Assistant"
            ],
            icons=[
                "speedometer2",
                "receipt",
                "credit-card",
                "building",
                "people",
                "graph-up",
                "robot"
            ],
            menu_icon="cast",
            default_index=0,
            styles={
                "container": {"padding": "0!important", "background-color": "transparent"},
                "icon": {"color": "white", "font-size": "18px"},
                "nav-link": {
                    "font-size": "16px",
                    "text-align": "left",
                    "margin": "0px",
                    "color": "white",
                    "--hover-color": "rgba(255,255,255,0.1)"
                },
                "nav-link-selected": {"background-color": "rgba(255,255,255,0.2)"},
            }
        )
        
        # Data sync status
        st.markdown("---")
        st.subheader("📊 Data Status")
        
        # Check data freshness
        bills_df = data_manager.load_data('bills')
        if not bills_df.empty:
            st.success(f"✅ Bills: {len(bills_df)} records")
        else:
            st.warning("⚠️ Bills: No data")
        
        payments_df = data_manager.load_data('payments')
        if not payments_df.empty:
            st.success(f"✅ Payments: {len(payments_df)} records")
        else:
            st.warning("⚠️ Payments: No data")
        
        vendors_df = data_manager.load_data('vendors')
        if not vendors_df.empty:
            st.success(f"✅ Vendors: {len(vendors_df)} records")
        else:
            st.warning("⚠️ Vendors: No data")
        
        # Sync all data button
        if st.button("🔄 Sync All Data", type="secondary"):
            with st.spinner("Syncing data..."):
                data_manager.load_data('bills', force_refresh=True)
                data_manager.load_data('payments', force_refresh=True)
                data_manager.load_data('vendors', force_refresh=True)
                data_manager.load_data('admin-users', force_refresh=True)
                data_manager.load_data('insights', force_refresh=True)
            st.success("Data synced!")
    
    # Main content area
    if selected == "Dashboard":
        dashboard_overview()
    elif selected == "Bills":
        bills_management()
    elif selected == "Payments":
        payments_tracking()
    elif selected == "Vendors":
        vendors_management()
    elif selected == "Admin Users":
        admin_users()
    elif selected == "Insights":
        insights_dashboard()
    elif selected == "AI Assistant":
        chatbot_section()

if __name__ == "__main__":
    main()

