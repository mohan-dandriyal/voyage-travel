
export const Container = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </div>
    )
}