import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Package,
  MessageSquare,
  LogOut,
  Settings,
  BarChart3,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { productAPI, contactAPI } from '@/lib/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await productAPI.getAll();
      return response.data;
    },
  });

  const { data: messagesData } = useQuery({
    queryKey: ['contact-messages'],
    queryFn: async () => {
      const response = await contactAPI.getAll(undefined, 1, 10);
      return response.data;
    },
  });

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'text-export',
      bgColor: 'bg-export/10',
      link: '/admin/products',
    },
    {
      title: 'New Messages',
      value: messagesData?.messages.filter((m) => m.status === 'NEW').length || 0,
      icon: MessageSquare,
      color: 'text-import',
      bgColor: 'bg-import/10',
      link: '/admin/messages',
    },
    {
      title: 'Active Products',
      value: products.filter((p) => p.isActive).length,
      icon: BarChart3,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      link: '/admin/products',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="container-corporate py-4 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Welcome back, {user?.name}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/')}
            >
              <Settings className="w-4 h-4 mr-2" />
              View Site
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container-corporate py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(stat.link)}
              className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </h3>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <h2 className="font-serif text-xl font-bold text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => navigate('/admin/products/new')}
              >
                <Package className="w-4 h-4 mr-2" />
                Add New Product
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => navigate('/admin/messages')}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                View Messages
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={() => navigate('/admin/products')}
              >
                <Settings className="w-4 h-4 mr-2" />
                Manage Products
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <h2 className="font-serif text-xl font-bold text-foreground mb-4">
              Recent Messages
            </h2>
            <div className="space-y-3">
              {messagesData?.messages.slice(0, 5).map((message) => (
                <div
                  key={message.id}
                  className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 cursor-pointer transition-colors"
                  onClick={() => navigate(`/admin/messages/${message.id}`)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-sm text-foreground">
                      {message.name}
                    </p>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        message.status === 'NEW'
                          ? 'bg-export/20 text-export'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {message.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {message.subject}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
