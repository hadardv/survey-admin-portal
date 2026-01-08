# Hooks

This folder contains custom React hooks for shared logic.

## Examples

- `useAuth`: Authentication logic
- `useFetch`: Data fetching
- `useForm`: Form handling
- `useDebounce`: Debouncing values

## Example

```jsx
// hooks/useAuth.js
import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auth logic here

  return { user, loading };
}
```

