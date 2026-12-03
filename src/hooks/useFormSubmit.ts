import { useState } from 'react';
import { AnyFormPayload } from '../utils/validation';

export interface SubmitState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
  fieldErrors: Record<string, string>;
}

export function useFormSubmit() {
  const [state, setState] = useState<SubmitState>({
    status: 'idle',
    message: '',
    fieldErrors: {},
  });

  const reset = () => {
    setState({ status: 'idle', message: '', fieldErrors: {} });
  };

  const submit = async (
    payload: AnyFormPayload,
    clientValidate: () => { valid: boolean; errors: Record<string, string> }
  ): Promise<boolean> => {
    const check = clientValidate();
    if (!check.valid) {
      setState({
        status: 'error',
        message: 'Please check the highlighted fields before sending.',
        fieldErrors: check.errors,
      });
      return false;
    }

    setState({ status: 'submitting', message: '', fieldErrors: {} });

    try {
      let response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // Fallback for Netlify static hosting if /api/submit is not mapped
      if (response.status === 404) {
        response = await fetch('/.netlify/functions/submit-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setState({
          status: 'error',
          message:
            data.message ||
            'We could not send your message right now. Please call or WhatsApp 064 011 2941.',
          fieldErrors: data.errors || {},
        });
        return false;
      }

      setState({
        status: 'success',
        message:
          data.message ||
          'Thank you. Your details have been received and sent to Black Youth Empowerment.',
        fieldErrors: {},
      });
      return true;
    } catch {
      setState({
        status: 'error',
        message:
          'Connection error while sending. Please try again, or message us directly on WhatsApp at 064 011 2941.',
        fieldErrors: {},
      });
      return false;
    }
  };

  return { state, submit, reset };
}
