import { Entity } from '../services/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface EntityTableProps {
  entities: Entity[];
  loading: boolean;
}

const EntityTable = ({ entities, loading }: EntityTableProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading && entities.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Loading entities...</p>
        </CardContent>
      </Card>
    );
  }

  if (entities.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground italic">
            No entities submitted yet. Submit your first entity above!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entities.map((entity) => (
            <TableRow key={entity.id}>
              <TableCell className="font-medium">{entity.firstName}</TableCell>
              <TableCell>{entity.lastName}</TableCell>
              <TableCell>
                <a
                  href={`mailto:${entity.email}`}
                  className="text-primary hover:underline"
                >
                  {entity.email}
                </a>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {entity.phone || '-'}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {entity.address || '-'}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(entity.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default EntityTable;
