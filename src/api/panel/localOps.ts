import { get, post } from '@/utils/request'

export function getLocalOpsMetrics<T>(itemIds?: number[]) {
  return post<T>({
    url: '/panel/localOps/metrics',
    data: (itemIds && itemIds.length > 0) ? { itemIds } : {},
  })
}

export function getDockerContainers<T>() {
  return get<T>({
    url: '/panel/localOps/containers',
  })
}
