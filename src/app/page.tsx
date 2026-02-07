export default function Home() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-8">
          {/* Header */}
          <header className="text-center space-y-2">
            <h1 className="text-5xl font-bold text-primary-600">
              Wardrobe
            </h1>
            <p className="text-xl text-muted-foreground">
              Your personal wardrobe management app
            </p>
          </header>

          {/* Test Card */}
          <div className="rounded-lg border border-border bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">
              Custom Theme Preview
            </h2>
            <p className="text-muted-foreground">
              This page demonstrates the custom Tailwind configuration with warm, modern colors.
            </p>

            {/* Color Swatches */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <div className="h-20 rounded-md bg-primary-500 flex items-center justify-center text-white font-medium">
                  Primary Color
                </div>
                <p className="text-sm text-center text-muted-foreground">Teal #14b8a6</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-md bg-secondary-400 flex items-center justify-center text-white font-medium">
                  Secondary Color
                </div>
                <p className="text-sm text-center text-muted-foreground">Rose #fb7185</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 rounded-md bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors">
                Primary Button
              </button>
              <button className="px-6 py-3 rounded-md bg-secondary-400 text-white font-medium hover:bg-secondary-500 transition-colors">
                Secondary Button
              </button>
            </div>
          </div>

          {/* Typography Test */}
          <div className="rounded-lg border border-border bg-muted p-6 space-y-3">
            <h3 className="text-xl font-semibold">Typography Scale</h3>
            <p className="text-sm text-muted-foreground">Small text for captions and labels</p>
            <p className="text-base text-foreground">Base text for body content</p>
            <p className="text-lg font-medium text-foreground">Large text for emphasis</p>
          </div>
        </div>
      </div>
    </main>
  );
}
