import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSupabaseAuth } from '../contexts/SupabaseAuthContext';
import { Billing } from '../lib/data';
import { SupabaseDatabaseService } from '../lib/supabaseDatabase';

export default function BillingScreen() {
  const { userProfile } = useSupabaseAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'payments'>('overview');
  const [bills, setBills] = useState<Billing[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedBill, setSelectedBill] = useState<Billing | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('');

  useEffect(() => {
    if (userProfile) {
      loadBills();
    }
  }, [userProfile]);

  const loadBills = async () => {
    if (!userProfile) return;
    
    try {
      setLoading(true);
              const userBills = await SupabaseDatabaseService.getBillingByPatient(userProfile.id);
      setBills(userBills);
    } catch (error) {
      console.error('Error loading bills:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTotalOutstanding = () => {
    return bills
      .filter(bill => bill.status === 'pending' || bill.status === 'overdue')
      .reduce((total, bill) => total + bill.patient_responsibility, 0);
  };

  const getTotalPaid = () => {
    return bills
      .filter(bill => bill.status === 'paid')
      .reduce((total, bill) => total + bill.patient_responsibility, 0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return '#38A169';
      case 'pending': return '#3182CE';
      case 'overdue': return '#E53E3E';
      case 'cancelled': return '#718096';
      default: return '#718096';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Paid';
      case 'pending': return 'Pending';
      case 'overdue': return 'Overdue';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handlePayment = async () => {
    if (!selectedBill || !paymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setLoading(true);
    try {
              await SupabaseDatabaseService.updateBilling(selectedBill.id, {
        status: 'paid',
        paid_date: new Date().toISOString(),
        payment_method: paymentMethod,
      });

      Alert.alert('Success', 'Payment processed successfully!', [
        { text: 'OK', onPress: () => {
          setShowPaymentModal(false);
          loadBills();
        }}
      ]);
    } catch (error) {
      Alert.alert('Error', 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPendingBills = () => {
    return bills.filter(bill => bill.status === 'pending' || bill.status === 'overdue');
  };

  const getPaidBills = () => {
    return bills.filter(bill => bill.status === 'paid');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'consultation': return 'medical';
      case 'medication': return 'medical-outline';
      case 'lab_test': return 'flask';
      case 'procedure': return 'cut';
      case 'room': return 'bed';
      default: return 'receipt';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'consultation': return '#3182CE';
      case 'medication': return '#38A169';
      case 'lab_test': return '#805AD5';
      case 'procedure': return '#DD6B20';
      case 'room': return '#2B6CB0';
      default: return '#718096';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D3748" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Billing & Payments</Text>
        
        <TouchableOpacity 
          style={styles.helpButton}
          onPress={() => Alert.alert('Help', 'Contact billing support for assistance')}
        >
          <Ionicons name="help-circle" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          onPress={() => setActiveTab('overview')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
            Overview
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'invoices' && styles.activeTab]}
          onPress={() => setActiveTab('invoices')}
        >
          <Text style={[styles.tabText, activeTab === 'invoices' && styles.activeTabText]}>
            Invoices
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'payments' && styles.activeTab]}
          onPress={() => setActiveTab('payments')}
        >
          <Text style={[styles.tabText, activeTab === 'payments' && styles.activeTabText]}>
            Payments
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && (
          <View>
            {/* Financial Summary */}
            <View style={styles.summarySection}>
              <Text style={styles.sectionTitle}>Financial Summary</Text>
              <View style={styles.summaryGrid}>
                <View style={styles.summaryCard}>
                  <Ionicons name="wallet" size={24} color="#E53E3E" />
                  <Text style={styles.summaryAmount}>{formatCurrency(getTotalOutstanding())}</Text>
                  <Text style={styles.summaryLabel}>Outstanding</Text>
                </View>
                
                <View style={styles.summaryCard}>
                  <Ionicons name="checkmark-circle" size={24} color="#38A169" />
                  <Text style={styles.summaryAmount}>{formatCurrency(getTotalPaid())}</Text>
                  <Text style={styles.summaryLabel}>Total Paid</Text>
            </View>
            
                <View style={styles.summaryCard}>
                  <Ionicons name="document-text" size={24} color="#3182CE" />
                  <Text style={styles.summaryAmount}>{bills.length}</Text>
                  <Text style={styles.summaryLabel}>Total Bills</Text>
                </View>
                
                <View style={styles.summaryCard}>
                  <Ionicons name="time" size={24} color="#DD6B20" />
                  <Text style={styles.summaryAmount}>
                    {bills.filter(bill => bill.status === 'overdue').length}
                  </Text>
                  <Text style={styles.summaryLabel}>Overdue</Text>
                  </View>
                </View>
              </View>
              
            {/* Recent Bills */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Bills</Text>
              {bills.slice(0, 3).map((bill) => (
                <View key={bill.id} style={styles.billCard}>
                  <View style={styles.billHeader}>
                    <View style={styles.billInfo}>
                      <Text style={styles.billDate}>{formatDate(bill.created_at)}</Text>
                      <Text style={styles.billAmount}>{formatCurrency(bill.total_amount)}</Text>
                    </View>
                    <View style={styles.statusContainer}>
                      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(bill.status) }]}>
                        <Text style={styles.statusText}>{getStatusText(bill.status)}</Text>
                      </View>
                    </View>
              </View>
              
                  <View style={styles.billItems}>
                    {bill.items.slice(0, 2).map((item, index) => (
                      <View key={index} style={styles.billItem}>
                        <Ionicons 
                          name={getCategoryIcon(item.category) as any} 
                          size={16} 
                          color={getCategoryColor(item.category)} 
                        />
                        <Text style={styles.billItemText}>{item.description}</Text>
                        <Text style={styles.billItemAmount}>{formatCurrency(item.total_price)}</Text>
                      </View>
                    ))}
                    {bill.items.length > 2 && (
                      <Text style={styles.moreItems}>+{bill.items.length - 2} more items</Text>
                    )}
                  </View>
                  
                  {bill.status === 'pending' && (
                <TouchableOpacity 
                  style={styles.payButton}
                      onPress={() => {
                        setSelectedBill(bill);
                        setShowPaymentModal(true);
                      }}
                >
                  <Text style={styles.payButtonText}>Pay Now</Text>
                </TouchableOpacity>
                  )}
                </View>
              ))}
              </View>
            </View>
        )}

        {activeTab === 'invoices' && (
          <View>
            <Text style={styles.sectionTitle}>All Invoices</Text>
            {loading ? (
              <ActivityIndicator size="large" color="#FF6B35" style={styles.loader} />
            ) : bills.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="receipt-outline" size={48} color="#A0AEC0" />
                <Text style={styles.emptyText}>No invoices found</Text>
              </View>
            ) : (
              bills.map((bill) => (
                <View key={bill.id} style={styles.invoiceCard}>
              <View style={styles.invoiceHeader}>
                <View style={styles.invoiceInfo}>
                      <Text style={styles.invoiceNumber}>Invoice #{bill.id.slice(-8)}</Text>
                      <Text style={styles.invoiceDate}>{formatDate(bill.created_at)}</Text>
                </View>
                <View style={styles.invoiceAmount}>
                      <Text style={styles.amountText}>{formatCurrency(bill.total_amount)}</Text>
                      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(bill.status) }]}>
                        <Text style={styles.statusText}>{getStatusText(bill.status)}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.invoiceDetails}>
                    <Text style={styles.detailLabel}>Due Date:</Text>
                    <Text style={styles.detailValue}>{formatDate(bill.due_date)}</Text>
                  </View>
                  
                  <View style={styles.invoiceDetails}>
                    <Text style={styles.detailLabel}>Insurance Coverage:</Text>
                    <Text style={styles.detailValue}>
                      {bill.insurance_coverage ? formatCurrency(bill.insurance_coverage) : 'None'}
                    </Text>
              </View>
              
                  <View style={styles.invoiceDetails}>
                    <Text style={styles.detailLabel}>Patient Responsibility:</Text>
                    <Text style={styles.detailValue}>{formatCurrency(bill.patient_responsibility)}</Text>
                  </View>
                
                <TouchableOpacity 
                    style={styles.viewDetailsButton}
                    onPress={() => {
                      setSelectedBill(bill);
                      setShowPaymentModal(true);
                    }}
                  >
                    <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
              </View>
              ))
            )}
          </View>
        )}

        {activeTab === 'payments' && (
          <View>
              <Text style={styles.sectionTitle}>Payment History</Text>
            {getPaidBills().length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="card-outline" size={48} color="#A0AEC0" />
                <Text style={styles.emptyText}>No payment history</Text>
            </View>
            ) : (
              getPaidBills().map((bill) => (
                <View key={bill.id} style={styles.paymentCard}>
              <View style={styles.paymentHeader}>
                <View style={styles.paymentInfo}>
                      <Text style={styles.paymentDate}>{formatDate(bill.paid_date!)}</Text>
                      <Text style={styles.paymentAmount}>{formatCurrency(bill.patient_responsibility)}</Text>
                </View>
                    <Ionicons name="checkmark-circle" size={24} color="#38A169" />
              </View>
              
              <View style={styles.paymentDetails}>
                    <Text style={styles.detailLabel}>Payment Method:</Text>
                    <Text style={styles.detailValue}>{bill.payment_method || 'Unknown'}</Text>
              </View>
              
              <View style={styles.paymentDetails}>
                    <Text style={styles.detailLabel}>Invoice:</Text>
                    <Text style={styles.detailValue}>#{bill.id.slice(-8)}</Text>
              </View>
            </View>
              ))
            )}
          </View>
        )}
      </ScrollView>

      {/* Payment Modal */}
      {showPaymentModal && selectedBill && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Payment</Text>
              <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
                <Ionicons name="close" size={24} color="#2D3748" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalPaymentDetails}>
              <Text style={styles.paymentLabel}>Amount Due:</Text>
              <Text style={styles.modalPaymentAmount}>{formatCurrency(selectedBill.patient_responsibility)}</Text>
              
              <Text style={styles.paymentLabel}>Due Date:</Text>
              <Text style={styles.modalPaymentDate}>{formatDate(selectedBill.due_date)}</Text>
            </View>

            <View style={styles.paymentMethods}>
              <Text style={styles.paymentLabel}>Payment Method:</Text>
              <TouchableOpacity
                style={[styles.paymentMethod, paymentMethod === 'credit_card' && styles.selectedMethod]}
                onPress={() => setPaymentMethod('credit_card')}
              >
                <Ionicons name="card" size={20} color="#4A5568" />
                <Text style={styles.methodText}>Credit Card</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.paymentMethod, paymentMethod === 'debit_card' && styles.selectedMethod]}
                onPress={() => setPaymentMethod('debit_card')}
              >
                <Ionicons name="card" size={20} color="#4A5568" />
                <Text style={styles.methodText}>Debit Card</Text>
        </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.paymentMethod, paymentMethod === 'bank_transfer' && styles.selectedMethod]}
                onPress={() => setPaymentMethod('bank_transfer')}
              >
                <Ionicons name="business" size={20} color="#4A5568" />
                <Text style={styles.methodText}>Bank Transfer</Text>
        </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.processPaymentButton, loading && styles.disabledButton]}
              onPress={handlePayment}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.processPaymentText}>Process Payment</Text>
              )}
        </TouchableOpacity>
      </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2D3748',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  helpButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A5568',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#718096',
  },
  activeTabText: {
    color: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  summarySection: {
    marginTop: 20,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 15,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  summaryCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#718096',
    marginTop: 4,
  },
  billCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  billHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  billInfo: {
    flex: 1,
  },
  billDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  billAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginTop: 2,
  },
  statusContainer: {
    marginLeft: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
  },
  billItems: {
    marginBottom: 10,
  },
  billItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  billItemText: {
    flex: 1,
    fontSize: 14,
    color: '#4A5568',
    marginLeft: 8,
  },
  billItemAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  moreItems: {
    fontSize: 12,
    color: '#718096',
    fontStyle: 'italic',
    marginLeft: 24,
  },
  payButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  invoiceCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  invoiceInfo: {
    flex: 1,
  },
  invoiceNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  invoiceDate: {
    fontSize: 14,
    color: '#718096',
    marginTop: 2,
  },
  invoiceAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 5,
  },
  invoiceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#718096',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  viewDetailsButton: {
    backgroundColor: '#3182CE',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  viewDetailsText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  paymentCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  paymentAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#38A169',
    marginTop: 2,
  },
  paymentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#A0AEC0',
    marginTop: 10,
  },
  loader: {
    marginTop: 40,
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  modalPaymentDetails: {
    marginBottom: 20,
  },
  paymentLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 5,
  },
  modalPaymentAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 15,
  },
  modalPaymentDate: {
    fontSize: 16,
    color: '#4A5568',
    marginBottom: 20,
  },
  paymentMethods: {
    marginBottom: 20,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedMethod: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  methodText: {
    fontSize: 16,
    color: '#4A5568',
    marginLeft: 10,
  },
  processPaymentButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#A0AEC0',
  },
  processPaymentText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
