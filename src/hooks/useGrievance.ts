import { useGrievance } from '../context';

export const useGrievanceData = () => {
    const { grievances, addGrievance, stats } = useGrievance();

    return {
        grievances,
        addGrievance,
        stats,
        // Helper to get counts by category
        getCategoryCounts: () => {
            const counts: Record<string, number> = {};
            grievances.forEach(g => {
                counts[g.category] = (counts[g.category] || 0) + 1;
            });
            return Object.entries(counts).map(([name, value]) => ({ name, value }));
        },
        // Helper to get counts by priority
        getPriorityCounts: () => {
            const counts: Record<string, number> = { critical: 0, medium: 0, low: 0 };
            grievances.forEach(g => {
                if (counts[g.priority] !== undefined) {
                    counts[g.priority]++;
                }
            });
            return [
                { name: 'Critical', value: counts.critical, color: '#ef4444' },
                { name: 'Medium', value: counts.medium, color: '#f59e0b' },
                { name: 'Low', value: counts.low, color: '#22c55e' }
            ];
        }
    };
};
