const Stats = () => {
    const stats = [
        {
            value: '50+',
            label: 'SUCCESSFUL AI IMPLEMENTATIONS',
        },
        {
            value: '20%',
            label: 'AVERAGE EFFICIENCY BOOST',
        },
        {
            value: '100%',
            label: 'AI ETHICS CERTIFIED',
        },
    ];

    return (
        <section className="py-32 bg-slate-50">
            <div className="max-w-8xl mx-auto px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center lg:text-left">
                            <div className="text-8xl font-extralight text-blue-950 mb-6 tracking-tight">{stat.value}</div>
                            <div className="text-xl text-blue-800/70 font-light tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
