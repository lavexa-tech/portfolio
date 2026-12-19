import { useMemo, useState } from 'react'
import { projects, type ProjectFilterId } from '../data/projects'

export function useProjectFilter() {
  const [filter, setFilter] = useState<ProjectFilterId>('all')

  const visibleProjects = useMemo(() => {
    if (filter === 'all') {
      return projects
    }

    return projects.filter((project) => project.category === filter)
  }, [filter])

  return { filter, setFilter, visibleProjects }
}
