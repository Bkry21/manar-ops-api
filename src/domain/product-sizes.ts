export type ProductUnit = 'bucket' | 'carton'
export type ProductSize = { id: string; label: string; unit: ProductUnit }

const SIZES_BY_DEPARTMENT: Record<string, ProductSize[]> = {
  tahina: [
    { id: 'bucket-15', label: 'جردل 15 كجم', unit: 'bucket' },
    { id: 'bucket-10', label: 'جردل 10 كجم', unit: 'bucket' },
    { id: 'bucket-5', label: 'جردل 5 كجم', unit: 'bucket' },
    { id: 'bucket-3', label: 'جردل 3 كجم', unit: 'bucket' },
    { id: 'bucket-2', label: 'جردل 2 كجم', unit: 'bucket' },
    { id: 'carton-1', label: 'كرتونة 1 كجم', unit: 'carton' },
    { id: 'carton-half', label: 'كرتونة نصف كيلو', unit: 'carton' },
    { id: 'carton-quarter', label: 'كرتونة ربع كيلو', unit: 'carton' },
  ],
  biscuit: [
    { id: 'carton', label: 'كرتونة', unit: 'carton' },
  ],
    juice: [
    { id: 'carton-strawberry', label: 'كرتونة فراولة', unit: 'carton' },
    { id: 'carton-mango', label: 'كرتونة مانجو', unit: 'carton' },
    { id: 'carton-orange', label: 'كرتونة برتقال', unit: 'carton' },
    { id: 'carton-pineapple', label: 'كرتونة أناناس', unit: 'carton' },
  ],
}

export function sizesForDepartment(departmentId: string): ProductSize[] {
  return SIZES_BY_DEPARTMENT[departmentId] ?? []
}