const charts = {
    'missing': {
        src: 'images/data_quality_missing_values.png',
        title: 'Data Quality Check',
        desc: 'Visualizing columns with the most missing values to understand data completeness.',
        analysis: `**Insight Identified**: 'Completeness' is a major issue in this dataset for auxiliary metadata. The analysis reveals significant missing data in columns such as Density(km2), Population(2022), and Area. While the core CO2 emission (Tons) data appears complete, these missing demographic factors limit the ability to perform per-capita comparisons.

**Why this visualization?**: The bar chart provides an immediate, comparative visual of which fields are most affected by data gaps. By plotting the count of missing values, we can instantly see that while core metrics like 'year' and 'country' might be complete, granular details are frequently absent.`
    },
    'trend': {
        src: 'images/global_trend.png',
        title: 'Global CO2 Trend (1750-2020)',
        desc: 'A historical view of the exponential increase in global CO2 emissions over time.',
        analysis: `**Global Insight**: This visualization shows the historical progression of total global CO2 emissions. It highlights the exponential growth of emissions since the industrial revolution, with a steep acceleration in the 20th and 21st centuries.

**Why this visualization?**: A line chart is the standard and most effective way to visualize time-series data. It allows us to clearly see the trajectory, identifying the exact periods where emissions began to accelerate (e.g., post-industrial revolution) and the rate of that change over centuries.`
    },
    'top10': {
        src: 'images/insight2_top_countries.png',
        title: 'Top 10 Emitters',
        desc: 'Comparison of the countries with the highest emissions in the latest recorded year.',
        analysis: `**Key Finding**: This bar chart identifies the major contributors to global CO2 emissions. It shows that a small number of large nations contribute a disproportionate amount.

**Why this visualization?**: A horizontal bar chart is ideal for ranking items (countries) by a quantitative value (emissions). It allows for an instant visual comparison of the magnitudes, making it easy to spot the leaders and the scale of difference between the top emitters.`
    },
    'pop': {
        src: 'images/insight3_co2_vs_population.png',
        title: 'Population vs Emissions',
        desc: 'Scatter plot analyzing the correlation between country population and CO2 output.',
        analysis: `**Correlation Analysis**: This scatter plot explores the relationship between a country's population size and its total CO2 output.

**Why this visualization?**: A scatter plot is essential for investigating the relationship between two numerical variables. Here, we use a **log-log scale** to accommodate the vast differences between small island nations and massive superpowers. This ensures all countries are visible and reveals the positive correlation that would be hidden in a standard linear plot.`
    },
    'clusters': {
        src: 'images/co2_clusters.png',
        title: 'K-Means Cluster Analysis',
        desc: 'Grouping of countries based on their Emission-Population profile.',
        analysis: `**Modelling Approach**: I implemented **K-Means Clustering** (Unsupervised Learning).
- **Description**: Used K-Means to group countries into 4 distinct clusters based on Population and CO2 Emissions. Applied Log transformation to both features to handle skewness.
- **Results**: The algorithm successfully identified distinct groups, clearly separating high-impact nations from smaller developing ones.

**Why this visualization?**:
- **Clarity on Multidimensionality**: Shows the relationship between size (population) and impact (emissions) simultaneously.
- **Pattern Recognition**: The coloring by 'Cluster' immediately reveals structure in the data.
- **Scale Handling**: Log-log axes allow us to see both tiny island nations and superpowers on the same chart.`
    }
};

function showChart(chartKey) {
    const data = charts[chartKey];
    if (!data) return;

    // Update image with fade effect
    const img = document.getElementById('main-image');
    img.style.opacity = '0';

    // Update text content immediately so it's ready when image fades in
    const title = document.querySelector('.header h1');
    const desc = document.getElementById('chart-description');
    const analysis = document.getElementById('analysis-content');

    title.textContent = data.title;
    desc.textContent = data.desc;

    // Simple markdown-like bold parsing
    analysis.innerHTML = data.analysis
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/- /g, '• ')
        .replace(/\n/g, '<br>');

    setTimeout(() => {
        img.src = data.src;
        img.onload = () => {
            img.style.opacity = '1';
        };
    }, 300);

    // Update buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// Initialize with first chart
window.onload = function () {
    const firstBtn = document.querySelector('.nav-btn');
    if (firstBtn) firstBtn.click();
};
