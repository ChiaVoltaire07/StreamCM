export const registerSchema = {
  parse: (value: unknown) => {
    if (!value || typeof value !== 'object') {
      throw new Error('Payload must be an object');
    }

    const payload = value as Record<string, unknown>;
    if (typeof payload.name !== 'string' || payload.name.trim().length < 2) {
      throw new Error('Name is required');
    }
    if (typeof payload.email !== 'string' || !payload.email.includes('@')) {
      throw new Error('A valid email is required');
    }
    if (typeof payload.password !== 'string' || payload.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    return payload;
  }
};

export const loginSchema = {
  parse: (value: unknown) => {
    if (!value || typeof value !== 'object') {
      throw new Error('Payload must be an object');
    }

    const payload = value as Record<string, unknown>;
    if (typeof payload.email !== 'string' || !payload.email.includes('@')) {
      throw new Error('A valid email is required');
    }
    if (typeof payload.password !== 'string' || payload.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    return payload;
  }
};
