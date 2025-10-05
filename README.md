# School Portal - Access Based Control System

A comprehensive school portal system with role-based access control for different user types including Super Admin, Admin, Parent/End User, and Vendor.

## Features

### 🔐 Access Based Control
- **Super Admin**: Complete system oversight and user management
- **Admin**: School-specific management of students and vendors
- **Parent/End User**: Student wallet management and transaction monitoring
- **Vendor**: Transaction processing and reporting

### 👥 User Roles & Capabilities

#### Super Admin
- System-wide user management
- School management
- Global reports and analytics
- System settings configuration

#### Admin (School Level)
- **Student Management**:
  - Add students via Excel import or manual entry
  - Student details: Name, Admission No., Parent info, Contact details
  - System-generated unique card numbers
  - Student status management (active/blocked)
  
- **Vendor Management**:
  - Add vendors via Excel import or manual entry
  - Vendor details: Name, License No., Email, Contact
  - System-generated unique vendor IDs
  - Vendor status management

#### Parent/End User
- **Student Profile**: View student information and photo
- **Wallet Management**:
  - View wallet balance
  - Add money to wallet
  - Withdraw money from wallet
- **Transaction History**:
  - Card Activity: Student purchase history
  - Wallet Activity: Money in/out transactions
- **Limits & Controls**:
  - Set daily/monthly spending limits
  - Enable/disable specific vendors
  - Advanced spending controls

#### Vendor
- **Vendor Profile**: View vendor information
- **Wallet Management**: View balance and withdraw funds
- **Transaction History**: View all transactions with students
- **Reporting**:
  - Daily transaction reports
  - Monthly transaction reports
  - Account summaries

### 📊 MOU Levels (Memorandum of Understanding)

#### Normal MOU
- Basic bill amount generation
- Transaction history
- Standard wallet management
- Basic spending controls
- Standard reporting

#### Premium MOU
- **Enhanced Features**:
  - Detailed product breakdown in bills
  - Advanced spending controls
  - Real-time analytics
  - Custom spending categories
  - Advanced reporting
  - Priority support
  - API access

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern design principles
- **Icons**: Font Awesome 6.0
- **Responsive Design**: Mobile-first approach

## 📁 Project Structure

```
school-frontend/
├── index.html              # Main login page
├── mou-levels.html         # MOU level selection page
├── styles.css             # Main stylesheet
├── script.js              # JavaScript functionality
└── README.md              # Project documentation
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **Login** with any email and select a role:
   - Super Admin
   - Admin
   - Parent/End User
   - Vendor

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradient backgrounds
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Interactive**: Smooth animations and hover effects
- **Accessible**: Clear navigation and user-friendly interface
- **Role-based**: Different dashboards for each user type

## 📱 Responsive Design

The portal is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones
- Different screen orientations

## 🔧 Customization

The system is built with modularity in mind:
- Easy to add new user roles
- Simple to modify dashboard layouts
- Flexible styling system
- Extensible JavaScript architecture

## 📈 Future Enhancements

- Backend integration
- Real-time notifications
- Advanced analytics
- Mobile app development
- Payment gateway integration
- Multi-language support

## 🎯 Key Benefits

1. **Centralized Management**: All school operations in one platform
2. **Parental Control**: Parents can monitor and control student spending
3. **Vendor Integration**: Seamless vendor onboarding and management
4. **Financial Transparency**: Complete transaction history and reporting
5. **Scalable Architecture**: Easy to expand and customize

## 📞 Support

For any questions or customization requests, please contact the development team.

---

**Note**: This is a frontend prototype. Backend integration, database connections, and payment processing would need to be implemented for a production environment.
