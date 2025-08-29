const Stats = () => {
    const stats = [
        {
            value: '24',
            label: 'AI MODELS TRAINED',
        },
        {
            value: '∞',
            label: 'POSSIBILITIES AHEAD',
        },
        {
            value: '1',
            label: 'MISSION: YOUR SUCCESS',
        },
    ];

    return (
        <section className="py-24 bg-white border-t border-gray-100">
            <div className="max-w-8xl mx-auto px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center lg:text-left">
                            <div className="font-headline text-7xl font-bold text-blue-950 mb-4 tracking-tight">{stat.value}</div>
                            <div className="font-body text-lg text-gray-600 font-semibold tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
