import { useState, useEffect } from 'react';
import EntityForm from './components/EntityForm';
import EntityTable from './components/EntityTable';
import { Entity, createEntity, fetchEntities } from './services/api';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Alert, AlertDescription } from './components/ui/alert';
import { RefreshCw } from 'lucide-react';

function App() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadEntities = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEntities();
      setEntities(data);
    } catch (err) {
      setError('Failed to load entities. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntities();
  }, []);

  const handleSubmit = async (formData: Omit<Entity, 'id' | 'createdAt'>) => {
    setError(null);
    try {
      const newEntity = await createEntity(formData);
      setEntities([...entities, newEntity]);
    } catch (err) {
      setError('Failed to create entity. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
            User Entity Service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Submit and view user information
          </p>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Submit New Entity</CardTitle>
              <CardDescription>
                Fill out the form below to submit a new user entity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <EntityForm onSubmit={handleSubmit} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Submitted Entities</CardTitle>
                  <CardDescription className="mt-1">
                    View all submitted user entities
                  </CardDescription>
                </div>
                <Button
                  onClick={loadEntities}
                  disabled={loading}
                  variant="outline"
                  size="sm"
                >
                  <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  {loading ? 'Loading...' : 'Refresh'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <EntityTable entities={entities} loading={loading} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default App;
