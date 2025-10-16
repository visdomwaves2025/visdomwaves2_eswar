import { Clock } from "lucide-react"
import Image from "next/image"

type ComingSoonProps = {
  featureName: string
}

export function ComingSoon({ featureName }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="relative w-full h-64">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-6">
              <Clock className="h-16 w-16 text-gray-400" />
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Coming Soon</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {featureName} is under development. We're working hard to bring you this feature soon!
          </p>
        </div>
      </div>
    </div>
  )
}
