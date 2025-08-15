# Environment Configuration Setup

## Overview
This Angular project now uses environment files to manage different configurations across development, staging, and production environments.

## Environment Files

### 1. `src/environments/environment.ts` (Default)
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5063/api'
};
```

### 2. `src/environments/environment.development.ts` (Development)
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5063/api'
};
```

### 3. `src/environments/environment.prod.ts` (Production)
```typescript
export const environment = {
  production: true,
  apiBaseUrl: 'https://your-production-api.com/api' // Update this URL
};
```

## Usage in Components/Services

### Import Environment
```typescript
import { environment } from '../../environments/environment';

// Use environment variables
const apiUrl = environment.apiBaseUrl;
const isProduction = environment.production;
```

### Example in Service
```typescript
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiBaseUrl;
  
  constructor(private http: HttpClient) { }
  
  // Your API methods here
}
```

## Build Commands

### Development Build
```bash
ng build --configuration=development
# or
ng build --configuration=development --watch
```

### Production Build
```bash
ng build --configuration=production
# or
ng build --configuration=production --watch
```

### Serve Commands
```bash
# Development (default)
ng serve

# Production
ng serve --configuration=production
```

## Environment Switching

The `angular.json` file is configured to automatically switch environment files:

- **Development**: Uses `environment.development.ts`
- **Production**: Uses `environment.prod.ts`
- **Default**: Uses `environment.ts`

## Benefits

1. **Environment Isolation**: Different configs for different environments
2. **Easy Configuration**: Change API URLs without touching code
3. **Build Optimization**: Production builds use production configs
4. **Team Collaboration**: Developers can have different local configs
5. **Deployment Flexibility**: Easy to deploy to different environments

## Updating API URLs

### For Development
Update `environment.development.ts`:
```typescript
apiBaseUrl: 'http://localhost:YOUR_PORT/api'
```

### For Production
Update `environment.prod.ts`:
```typescript
apiBaseUrl: 'https://your-actual-production-domain.com/api'
```

## Security Note
- Never commit sensitive information (API keys, passwords) to environment files
- Use environment variables for sensitive data in production
- Environment files are bundled with the application
