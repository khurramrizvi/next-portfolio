import React from 'react'

const ThreeDAvater = () => {
  return (
     <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-active)] rounded-full transform rotate-12">
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[var(--surface-card)] rounded-full">
                      <div className="absolute top-4 left-3 w-2 h-2 bg-[var(--ink)] rounded-full"></div>
                      <div className="absolute top-4 right-3 w-2 h-2 bg-[var(--ink)] rounded-full"></div>
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-6 h-3 border-2 border-[var(--ink)] border-t-0 rounded-b-full"></div>
                    </div>

                    <div className="absolute top-20 -left-8 w-12 h-4 bg-[var(--primary-active)] rounded-full transform -rotate-45"></div>
                    <div className="absolute top-20 -right-8 w-12 h-4 bg-[var(--primary-active)] rounded-full transform rotate-45"></div>

                    <div className="absolute bottom-8 left-16 w-4 h-16 bg-[var(--primary-active)] rounded-full"></div>
                    <div className="absolute bottom-8 right-16 w-4 h-16 bg-[var(--primary-active)] rounded-full"></div>

                    <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-12 h-8 bg-[var(--surface-dark)] rounded">
                      <div className="w-full h-1/2 bg-[var(--surface-dark-elevated)] rounded-t"></div>
                    </div>
                  </div>

                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-[var(--accent-amber)] rounded-lg transform rotate-12 animate-bounce"></div>
                  <div className="absolute top-12 -left-8 w-6 h-6 bg-[var(--primary)] rounded-full animate-pulse"></div>
                  <div className="absolute bottom-4 -right-8 w-10 h-6 bg-[var(--accent-teal)] rounded-full transform -rotate-12"></div>
                </div>

                <div className="absolute -bottom-8 right-8 flex flex-col items-center text-[var(--muted)]">
                  <span className="text-xs mb-2">Scroll Down</span>
                  <div className="w-px h-8 bg-[var(--hairline)]"></div>
                  <div className="w-2 h-2 bg-[var(--muted)] rounded-full mt-1 animate-bounce"></div>
                </div>
              </div>
            </div>
  )
}

export default ThreeDAvater
