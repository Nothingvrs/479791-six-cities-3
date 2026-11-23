import axios from 'axios';
import {mockAdapter} from './mock-server';

// Учебный backend htmlacademy-react-3.appspot.com больше не работает,
// запросы обслуживает локальный мок-адаптер из mock-server.tsx.
export const createApi = () => axios.create({
  adapter: mockAdapter,
  timeout: 5000
});
