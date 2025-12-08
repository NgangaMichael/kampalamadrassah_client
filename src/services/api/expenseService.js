// services/api/expenseService.js
import apiClient from './clients/apiClient.js';
import { EXPENSE_ENDPOINTS } from './endpoints/expenseEndpoint.js';

export const expenseService = {
  // Get all expenses
  async getAllExpenses() {
    try {
      const expenses = await apiClient.get(EXPENSE_ENDPOINTS.GET_ALL);
      console.log('Fetched expenses:', expenses);
      return expenses;
    } catch (error) {
      console.error('Error fetching expenses:', error);
      throw error;
    }
  },

  // Create a new expense
  async createExpenses(expenseData) {
    try {
      const payload = {
        category: expenseData.category,
        description: expenseData.description,
        amount: expenseData.amount,
        paymentmethod: expenseData.paymentmethod,
        paidto: expenseData.paidto,
        status: expenseData.status,
        person: expenseData.person,
        type: expenseData.type,
        madrasahid: expenseData.madrasahid
      };

      console.log('Creating expense:', payload);
      const newExpense = await apiClient.post(EXPENSE_ENDPOINTS.CREATE, payload);
      return newExpense;
    } catch (error) {
      console.error('Error creating expense:', error);
      throw error;
    }
  },

  // Get expense by ID
  async getExpenseById(id) {
    try {
      const expense = await apiClient.get(EXPENSE_ENDPOINTS.GET_BY_ID(id));
      return expense;
    } catch (error) {
      console.error('Error fetching expense by ID:', error);
      throw error;
    }
  },

  // Update expense
  async updateExpense(id,expenseData) {
    try {
      const payload = {
        category: expenseData.category,
        description: expenseData.description,
        amount: expenseData.amount,
        paymentmethod: expenseData.paymentmethod,
        paidto: expenseData.paidto,
        status: expenseData.status,
        person: expenseData.person,
      };

      console.log('Updating expense:', payload);
      const updatedExpense = await apiClient.put(EXPENSE_ENDPOINTS.UPDATE(id), payload);
      return updatedExpense;
    } catch (error) {
      console.error('Error updating expense:', error);
      throw error;
    }
  },

  // Delete expense
  async deleteExpense(id) {
    try {
      await apiClient.delete(EXPENSE_ENDPOINTS.DELETE(id));
      console.log('Expense deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting expense:', error);
      throw error;
    }
  }
};