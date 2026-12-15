import { Box } from '@/components/ui/box';
import {MainComponent} from './components/Main';

export default function Home() {
  return (
    <Box className="flex-1 bg-background">
      <MainComponent/>
    </Box>
  );
}
