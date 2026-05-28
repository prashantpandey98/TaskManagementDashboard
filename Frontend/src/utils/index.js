import { PASSWORD_MIN_LENGTH } from './constants';
import { VALIDATION } from './strings';

export const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email) errors.email = VALIDATION.EMAIL_REQUIRED;
  else if (!validateEmail(email)) errors.email = VALIDATION.EMAIL_INVALID;
  if (!password) errors.password = VALIDATION.PASSWORD_REQUIRED;
  else if (password.length < PASSWORD_MIN_LENGTH) errors.password = VALIDATION.PASSWORD_MIN;
  return errors;
};

export const validateSignupForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!name?.trim()) errors.name = VALIDATION.NAME_REQUIRED;
  if (!email) errors.email = VALIDATION.EMAIL_REQUIRED;
  else if (!validateEmail(email)) errors.email = VALIDATION.EMAIL_INVALID;
  if (!password) errors.password = VALIDATION.PASSWORD_REQUIRED;
  else if (password.length < PASSWORD_MIN_LENGTH) errors.password = VALIDATION.PASSWORD_MIN;
  if (password !== confirmPassword) errors.confirmPassword = VALIDATION.PASSWORDS_MISMATCH;
  return errors;
};

export const validateTaskForm = ({ title }) => {
  const errors = {};
  if (!title?.trim()) errors.title = VALIDATION.TITLE_REQUIRED;
  return errors;
};

export const formatDate = (date) => date ? new Date(date).toLocaleDateString() : '';

export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

export const debounce = (fn, ms) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};
