import * as Speech from 'expo-speech';

/**
 * Servicio de Texto a Voz
 * Proporciona funcionalidades para leer texto en voz alta
 */

export const TextToSpeechService = {
  /**
   * Habla un texto en la lengua especificada
   * @param {string} text - El texto a pronunciar
   * @param {object} options - Opciones adicionales
   */
  speak: async (text, options = {}) => {
    try {
      const defaultOptions = {
        language: 'es-ES',
        pitch: 1.0,
        rate: 0.9,
        ...options,
      };

      await Speech.speak(text, defaultOptions);
    } catch (error) {
      console.error('Error en Text-to-Speech:', error);
    }
  },

  /**
   * Detiene la reproducción actual
   */
  stop: async () => {
    try {
      await Speech.stop();
    } catch (error) {
      console.error('Error al detener Speech:', error);
    }
  },

  /**
   * Pausa la reproducción
   */
  pause: async () => {
    try {
      await Speech.pause();
    } catch (error) {
      console.error('Error al pausar Speech:', error);
    }
  },

  /**
   * Resume la reproducción
   */
  resume: async () => {
    try {
      await Speech.resume();
    } catch (error) {
      console.error('Error al resumir Speech:', error);
    }
  },

  /**
   * Obtiene las voces disponibles
   */
  getAvailableVoices: async () => {
    try {
      return await Speech.getAvailableVoicesAsync();
    } catch (error) {
      console.error('Error al obtener voces disponibles:', error);
      return [];
    }
  },

  /**
   * Verifica si Speech está disponible
   */
  isSpeechAvailable: async () => {
    try {
      return await Speech.isSpeaking();
    } catch (error) {
      console.error('Error al verificar disponibilidad:', error);
      return false;
    }
  },
};

export default TextToSpeechService;
