
import React, { useState, useEffect, createContext, useContext } from 'react';

// Context for authentication and user state
const AppContext = createContext();

// Mock data
const mockUsers = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Administrador' },
  { id: 2, username: 'caixa1', password: 'caixa123', role: 'cashier', name: 'Caixa João' },
  { id: 3, username: 'gestor1', password: 'gestor123', role: 'manager', name: 'Gestor Maria' }
];

const mockProducts = [
  { id: 1, name: 'Chip Pré-pago', category: 'Telecom', price: 5.00, stock: 45, supplier: 'Vivo', expiry: null },
  { id: 2, name: 'Plano Internet 100MB', category: 'Internet', price: 99.90, stock: 100, supplier: 'Claro', expiry: null },
  { id: 3, name: 'Recarga R$20', category: 'Recargas', price: 20.00, stock: 200, supplier: 'TIM', expiry: null },
  { id: 4, name: 'Antena Wi-Fi', category: 'Equipamentos', price: 149.90, stock: 8, supplier: 'TP-Link', expiry: null },
  { id: 5, name: 'Instalação Básica', category: 'Serviços', price: 50.00, stock: null, supplier: null, expiry: null }
];

const mockServices = [
  { id: 1, name: 'Instalação de Internet', type: 'fixed', price: 50.00, active: true },
  { id: 2, name: 'Manutenção de Roteador', type: 'fixed', price: 80.00, active: true },
  { id: 3, name: 'Recarga de Crédito', type: 'variable', price: 0, active: true },
  { id: 4, name: 'Configuração de Wi-Fi', type: 'fixed', price: 30.00, active: true }
];

const mockCustomers = [
  { id: 1, name: 'Carlos Silva', nif: '123.456.789-00', phone: '(11) 98765-4321', email: 'carlos@email.com', creditLimit: 500, creditUsed: 120, type: 'regular' },
  { id: 2, name: 'Ana Oliveira', nif: '987.654.321-00', phone: '(11) 91234-5678', email: 'ana@email.com', creditLimit: 300, creditUsed: 80, type: 'regular' }
];

const mockSales = [
  { id: 1, date: '2024-01-15', customer: 'Carlos Silva', total: 149.90, items: ['Antena Wi-Fi'], payment: 'Cartão', status: 'completed', operator: 'Caixa João' },
  { id: 2, date: '2024-01-15', customer: 'Cliente Avulso', total: 25.00, items: ['Recarga R$20', 'Chip Pré-pago'], payment: 'Dinheiro', status: 'completed', operator: 'Caixa João' },
  { id: 3, date: '2024-01-14', customer: 'Ana Oliveira', total: 179.90, items: ['Plano Internet 100MB', 'Instalação Básica'], payment: 'Crédito', status: 'pending', operator: 'Caixa João' }
];

// Icons
const icons = {
  User: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Lock: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Home: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  ShoppingCart: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5h14.6m-14.6 0L13 13" />
    </svg>
  ),
  Chart: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Settings: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Users: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.879-1.13M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Plus: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  Search: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Trash: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  ),
  Edit: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  LogOut: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
  Bell: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM12 19c0 1.105-1.343 2-3 2s-3-.895-3-2H5c0 1.105 1.343 2 3 2s3-.895 3-2v-2H5V5c0-1.105 1.343-2 3-2s3 .895 3 2v12z" />
    </svg>
  ),
  Printer: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
    </svg>
  ),
  Download: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  CreditCard: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  Percent: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
    </svg>
  ),
  AlertTriangle: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [otpEnabled, setOtpEnabled] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [products, setProducts] = useState(mockProducts);
  const [services, setServices] = useState(mockServices);
  const [customers, setCustomers] = useState(mockCustomers);
  const [sales, setSales] = useState(mockSales);
  const [newSale, setNewSale] = useState({
    customer: '',
    items: [],
    payment: 'Dinheiro',
    discount: 0,
    partialPayment: false,
    partialAmount: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [config, setConfig] = useState({
    currency: 'BRL',
    taxRate: 10,
    invoiceLogo: null,
    invoiceHeader: 'Sistema de Vendas - Telecom',
    invoiceFooter: 'Obrigado pela preferência!',
    paymentMethods: ['Dinheiro', 'Cartão', 'Transferência', 'Crédito'],
    categories: ['Telecom', 'Internet', 'Recargas', 'Equipamentos', 'Serviços']
  });

  // Authentication
  const handleLogin = (e) => {
    e.preventDefault();
    const user = mockUsers.find(u => u.username === loginForm.username && u.password === loginForm.password);
    
    if (user) {
      if (otpEnabled) {
        setShowOtpInput(true);
      } else {
        setCurrentUser(user);
        setCurrentView('main');
      }
    } else {
      alert('Credenciais inválidas!');
    }
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    // Simulate OTP verification
    if (otpCode === '123456') {
      const user = mockUsers.find(u => u.username === loginForm.username);
      setCurrentUser(user);
      setCurrentView('main');
    } else {
      alert('Código OTP inválido!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setLoginForm({ username: '', password: '' });
    setShowOtpInput(false);
    setOtpCode('');
  };

  // Sales functions
  const addToSale = (item, type) => {
    const existingItem = newSale.items.find(i => i.id === item.id && i.type === type);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      newSale.items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        type: type
      });
    }
    
    setNewSale({...newSale});
  };

  const removeFromSale = (itemId, type) => {
    const updatedItems = newSale.items.filter(i => !(i.id === itemId && i.type === type));
    setNewSale({...newSale, items: updatedItems});
  };

  const calculateTotal = () => {
    const subtotal = newSale.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = (subtotal * newSale.discount) / 100;
    return subtotal - discountAmount;
  };

  const completeSale = () => {
    const total = calculateTotal();
    const sale = {
      id: sales.length + 1,
      date: new Date().toISOString().split('T')[0],
      customer: newSale.customer || 'Cliente Avulso',
      total: total,
      items: newSale.items.map(i => i.name),
      payment: newSale.payment,
      status: newSale.partialPayment ? 'pending' : 'completed',
      operator: currentUser.name
    };
    
    setSales([sale, ...sales]);
    setNewSale({
      customer: '',
      items: [],
      payment: 'Dinheiro',
      discount: 0,
      partialPayment: false,
      partialAmount: 0
    });
    
    alert('Venda registrada com sucesso!');
  };

  // Context value
  const contextValue = {
    currentUser,
    products,
    services,
    customers,
    sales,
    config,
    currentView,
    setCurrentView,
    addToSale,
    removeFromSale,
    newSale,
    setNewSale,
    calculateTotal,
    completeSale
  };

  // Dashboard stats
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  const recentSales = sales.slice(0, 5);
  const lowStockItems = products.filter(p => p.stock < 10 && p.stock > 0);
  const overdueCustomers = customers.filter(c => c.creditUsed > c.creditLimit * 0.8);

  if (!currentUser && currentView === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Sistema de Vendas</h1>
            <p className="text-blue-100">Telecomunicações & Serviços</p>
          </div>
          
          <div className="p-8">
            {!showOtpInput ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Usuário</label>
                  <input
                    type="text"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Digite seu usuário"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Digite sua senha"
                    required
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={otpEnabled}
                      onChange={(e) => setOtpEnabled(e.target.checked)}
                      className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-600">Autenticação de dois fatores</span>
                  </label>
                  
                  <button
                    type="button"
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Esqueceu a senha?
                  </button>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Entrar
                </button>
              </form>
            ) : (
              <form onSubmit={verifyOtp} className="space-y-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <icons.Bell className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Verificação de Segurança</h3>
                  <p className="text-gray-600 text-sm mt-2">Digite o código OTP enviado para seu dispositivo</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Código OTP</label>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-center text-xl font-mono"
                    placeholder="123456"
                    maxLength={6}
                    required
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowOtpInput(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all"
                  >
                    Verificar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                  <icons.ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Sistema de Vendas</h1>
                  <p className="text-sm text-gray-500">{currentUser?.role === 'admin' ? 'Administrador' : 
                    currentUser?.role === 'manager' ? 'Gestor' : 'Caixa'}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{currentUser?.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <icons.LogOut className="w-5 h-5" />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <nav className="bg-white rounded-xl shadow-sm p-4 space-y-2">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: icons.Home },
                  { id: 'sales', label: 'Vendas', icon: icons.ShoppingCart },
                  { id: 'products', label: 'Produtos', icon: icons.Users },
                  { id: 'services', label: 'Serviços', icon: icons.Bell },
                  { id: 'customers', label: 'Clientes', icon: icons.User },
                  { id: 'reports', label: 'Relatórios', icon: icons.Chart },
                  { id: 'settings', label: 'Configurações', icon: icons.Settings }
                ].map(item => {
                  const canAccess = 
                    (currentUser?.role === 'admin') ||
                    (currentUser?.role === 'cashier' && ['dashboard', 'sales'].includes(item.id)) ||
                    (currentUser?.role === 'manager' && !['settings'].includes(item.id));
                  
                  return canAccess && (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                        activeTab === item.id 
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' 
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Vendas Hoje</p>
                          <p className="text-2xl font-bold text-gray-900">R$ {totalSales.toFixed(2)}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <icons.ShoppingCart className="w-6 h-6 text-blue-600" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Produtos</p>
                          <p className="text-2xl font-bold text-gray-900">{products.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <icons.Users className="w-6 h-6 text-green-600" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Clientes</p>
                          <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <icons.User className="w-6 h-6 text-purple-600" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Serviços</p>
                          <p className="text-2xl font-bold text-gray-900">{services.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                          <icons.Bell className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Últimas Vendas</h3>
                      <div className="space-y-3">
                        {recentSales.map(sale => (
                          <div key={sale.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{sale.customer}</p>
                              <p className="text-sm text-gray-500">{sale.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">R$ {sale.total.toFixed(2)}</p>
                              <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                                sale.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {sale.status === 'completed' ? 'Concluído' : 'Pendente'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas</h3>
                      <div className="space-y-3">
                        {lowStockItems.length > 0 && (
                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-center">
                              <icons.AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                              <span className="font-medium text-yellow-800">
                                {lowStockItems.length} produto(s) com estoque baixo
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {overdueCustomers.length > 0 && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center">
                              <icons.AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                              <span className="font-medium text-red-800">
                                {overdueCustomers.length} cliente(s) com crédito acima do limite
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {lowStockItems.length === 0 && overdueCustomers.length === 0 && (
                          <div className="text-center text-gray-500 py-4">
                            Nenhum alerta no momento
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Atalhos Rápidos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {['Nova Venda', 'Novo Produto', 'Novo Cliente', 'Relatórios'].map(action => (
                        <button
                          key={action}
                          className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all"
                        >
                          <icons.Plus className="w-8 h-8 text-gray-400 mb-2" />
                          <span className="text-sm font-medium text-gray-700">{action}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sales' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Ponto de Venda</h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Products */}
                      <div className="lg:col-span-2">
                        <div className="mb-4">
                          <div className="relative">
                            <icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                              type="text"
                              placeholder="Buscar produtos..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                          {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(product => (
                            <div key={product.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => addToSale(product, 'product')}>
                              <h4 className="font-semibold text-gray-900">{product.name}</h4>
                              <p className="text-sm text-gray-600">{product.category}</p>
                              <p className="text-lg font-bold text-blue-600 mt-2">R$ {product.price.toFixed(2)}</p>
                              <p className={`text-xs mt-1 ${product.stock < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                                Estoque: {product.stock}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Sale Summary */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo da Venda</h3>
                        
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cliente</label>
                          <select
                            value={newSale.customer}
                            onChange={(e) => setNewSale({...newSale, customer: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Cliente Avulso</option>
                            {customers.map(customer => (
                              <option key={customer.id} value={customer.name}>
                                {customer.name} ({customer.creditUsed}/{customer.creditLimit})
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                          {newSale.items.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">Nenhum item adicionado</p>
                          ) : (
                            newSale.items.map((item, index) => (
                              <div key={index} className="flex justify-between items-center bg-white p-3 rounded-lg">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">{item.name}</p>
                                  <p className="text-sm text-gray-500">R$ {item.price.toFixed(2)} x {item.quantity}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="font-semibold text-gray-900">
                                    R$ {(item.price * item.quantity).toFixed(2)}
                                  </span>
                                  <button
                                    onClick={() => removeFromSale(item.id, item.type)}
                                    className="text-red-600 hover:text-red-800"
                                  >
                                    <icons.Trash className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                        
                        <div className="space-y-3 bg-white p-4 rounded-lg mb-4">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-semibold">R$ {newSale.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              placeholder="Desconto %"
                              value={newSale.discount}
                              onChange={(e) => setNewSale({...newSale, discount: parseFloat(e.target.value) || 0})}
                              className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                              max="100"
                            />
                            <span className="text-sm text-gray-500">Desconto</span>
                          </div>
                          
                          <div className="border-t pt-2">
                            <div className="flex justify-between font-bold text-lg">
                              <span>Total:</span>
                              <span>R$ {calculateTotal().toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Forma de Pagamento</label>
                            <select
                              value={newSale.payment}
                              onChange={(e) => setNewSale({...newSale, payment: e.target.value})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              {config.paymentMethods.map(method => (
                                <option key={method} value={method}>{method}</option>
                              ))}
                            </select>
                          </div>
                          
                          <button
                            onClick={completeSale}
                            disabled={newSale.items.length === 0}
                            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                          >
                            Finalizar Venda
                          </button>
                          
                          <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <icons.Printer className="w-5 h-5" />
                            <span>Imprimir Recibo</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'products' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Produtos</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <icons.Plus className="w-5 h-5" />
                      <span>Novo Produto</span>
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Nome</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Categoria</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Preço</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Estoque</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Fornecedor</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(product => (
                          <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium text-gray-900">{product.name}</td>
                            <td className="py-3 px-4 text-gray-600">{product.category}</td>
                            <td className="py-3 px-4 font-semibold text-gray-900">R$ {product.price.toFixed(2)}</td>
                            <td className={`py-3 px-4 ${product.stock < 10 ? 'text-red-600 font-semibold' : 'text-gray-900'}`}>
                              {product.stock}
                            </td>
                            <td className="py-3 px-4 text-gray-600">{product.supplier}</td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <button className="text-blue-600 hover:text-blue-800">
                                  <icons.Edit className="w-5 h-5" />
                                </button>
                                <button className="text-red-600 hover:text-red-800">
                                  <icons.Trash className="w-5 h-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Serviços</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <icons.Plus className="w-5 h-5" />
                      <span>Novo Serviço</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map(service => (
                      <div key={service.id} className="bg-gray-50 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            service.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {service.active ? 'Ativo' : 'Inativo'}
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Tipo:</span> {service.type === 'fixed' ? 'Fixo' : 'Variável'}
                          </p>
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Preço:</span> {service.price > 0 ? `R$ ${service.price.toFixed(2)}` : 'Variável'}
                          </p>
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Status:</span> {service.active ? 'Disponível' : 'Desativado'}
                          </p>
                        </div>
                        
                        <div className="flex space-x-2 mt-4">
                          <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                            <icons.Edit className="w-4 h-4 inline mr-1" />
                            Editar
                          </button>
                          <button className="flex-1 bg-gray-200 text-gray-800 py-2 px-3 rounded-lg hover:bg-gray-300 transition-colors text-sm">
                            {service.active ? 'Desativar' : 'Ativar'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'customers' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Clientes</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <icons.Plus className="w-5 h-5" />
                      <span>Novo Cliente</span>
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Nome</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">NIF</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Telefone</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Crédito</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {customers.map(customer => (
                          <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium text-gray-900">{customer.name}</td>
                            <td className="py-3 px-4 text-gray-600">{customer.nif}</td>
                            <td className="py-3 px-4 text-gray-600">{customer.phone}</td>
                            <td className="py-3 px-4 text-gray-600">{customer.email}</td>
                            <td className="py-3 px-4">
                              <div className="text-sm">
                                <p className="font-medium text-gray-900">R$ {customer.creditUsed.toFixed(2)}/{customer.creditLimit}</p>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                  <div 
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{width: `${(customer.creditUsed / customer.creditLimit) * 100}%`}}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <button className="text-blue-600 hover:text-blue-800">
                                  <icons.Edit className="w-5 h-5" />
                                </button>
                                <button className="text-red-600 hover:text-red-800">
                                  <icons.Trash className="w-5 h-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Relatórios</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <h3 className="font-semibold text-blue-900 mb-2">Vendas por Produto</h3>
                        <p className="text-2xl font-bold text-blue-900">R$ 15.240,00</p>
                        <p className="text-sm text-blue-700">+12% vs mês anterior</p>
                      </div>
                      
                      <div className="bg-green-50 rounded-lg p-4">
                        <h3 className="font-semibold text-green-900 mb-2">Vendas por Serviço</h3>
                        <p className="text-2xl font-bold text-green-900">R$ 8.760,00</p>
                        <p className="text-sm text-green-700">+8% vs mês anterior</p>
                      </div>
                      
                      <div className="bg-purple-50 rounded-lg p-4">
                        <h3 className="font-semibold text-purple-900 mb-2">Lucro Total</h3>
                        <p className="text-2xl font-bold text-purple-900">R$ 6.480,00</p>
                        <p className="text-sm text-purple-700">+15% vs mês anterior</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Vendas por Período</h3>
                        <div className="h-64 bg-white rounded-lg flex items-center justify-center">
                          <p className="text-gray-500">Gráfico de vendas</p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Produtos Mais Vendidos</h3>
                        <div className="space-y-3">
                          {products.slice(0, 5).map((product, index) => (
                            <div key={product.id} className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-900">{index + 1}. {product.name}</span>
                              <span className="text-sm text-gray-600">{Math.floor(Math.random() * 100) + 20} unidades</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end mt-6">
                      <button className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                        <icons.Download className="w-5 h-5" />
                        <span>Exportar Relatório</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && currentUser?.role === 'admin' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Configurações do Sistema</h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Configurações Gerais</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Moeda Padrão</label>
                          <select
                            value={config.currency}
                            onChange={(e) => setConfig({...config, currency: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="BRL">Real Brasileiro (R$)</option>
                            <option value="USD">Dólar Americano ($)</option>
                            <option value="EUR">Euro (€)</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Taxa de Imposto (%)</label>
                          <input
                            type="number"
                            value={config.taxRate}
                            onChange={(e) => setConfig({...config, taxRate: parseFloat(e.target.value) || 0})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            step="0.1"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Formas de Pagamento</label>
                          {config.paymentMethods.map((method, index) => (
                            <div key={index} className="flex items-center space-x-2 mb-2">
                              <input
                                type="text"
                                value={method}
                                onChange={(e) => {
                                  const newMethods = [...config.paymentMethods];
                                  newMethods[index] = e.target.value;
                                  setConfig({...config, paymentMethods: newMethods});
                                }}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <button
                                onClick={() => {
                                  const newMethods = config.paymentMethods.filter((_, i) => i !== index);
                                  setConfig({...config, paymentMethods: newMethods});
                                }}
                                className="text-red-600 hover:text-red-800"
                              >
                                <icons.Trash className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                          <button
                            onClick={() => setConfig({...config, paymentMethods: [...config.paymentMethods, '']})}
                            className="text-blue-600 hover:text-blue-800 text-sm mt-2"
                          >
                            + Adicionar forma de pagamento
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuração de Notas Fiscais</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cabeçalho</label>
                          <textarea
                            value={config.invoiceHeader}
                            onChange={(e) => setConfig({...config, invoiceHeader: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Rodapé</label>
                          <textarea
                            value={config.invoiceFooter}
                            onChange={(e) => setConfig({...config, invoiceFooter: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Logotipo</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <p className="text-gray-500 mb-2">Arraste e solte uma imagem aqui</p>
                            <p className="text-sm text-gray-400">ou</p>
                            <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                              Selecionar Arquivo
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Gerenciamento de Usuários</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Nome</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Usuário</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Função</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Ações</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockUsers.map(user => (
                            <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                              <td className="py-3 px-4 text-gray-600">{user.username}</td>
                              <td className="py-3 px-4 capitalize text-gray-900">
                                {user.role === 'admin' ? 'Administrador' : 
                                 user.role === 'cashier' ? 'Caixa' : 'Gestor'}
                              </td>
                              <td className="py-3 px-4">
                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                  Ativo
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex space-x-2">
                                  <button className="text-blue-600 hover:text-blue-800">
                                    <icons.Edit className="w-5 h-5" />
                                  </button>
                                  <button className="text-red-600 hover:text-red-800">
                                    <icons.Trash className="w-5 h-5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;

