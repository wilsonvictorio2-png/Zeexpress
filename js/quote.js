// ============================================
// QUOTE CALCULATOR
// ============================================

const quoteForm = document.getElementById('quoteForm');
const quoteResult = document.getElementById('quoteResult');

if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateQuote();
    });
}

// Pricing Configuration
const pricingConfig = {
    serviceTypes: {
        'same-day': { baseFare: 2500, perKm: 50, label: 'Same-Day Delivery' },
        'next-day': { baseFare: 3500, perKm: 30, label: 'Next-Day Delivery' },
        'standard': { baseFare: 2000, perKm: 20, label: 'Standard Delivery (3-5 days)' }
    },
    packageTypes: {
        'documents': { surcharge: 0, label: 'Documents' },
        'general': { surcharge: 0, label: 'General Goods' },
        'fragile': { surcharge: 1500, label: 'Fragile Items' },
        'electronics': { surcharge: 2000, label: 'Electronics' },
        'perishable': { surcharge: 3000, label: 'Perishables' }
    },
    weightSurcharges: [
        { min: 0, max: 2, surcharge: 0 },
        { min: 2, max: 5, surcharge: 500 },
        { min: 5, max: 10, surcharge: 1000 },
        { min: 10, max: 20, surcharge: 2000 },
        { min: 20, max: Infinity, surcharge: 'custom' }
    ]
};

function calculateQuote() {
    try {
        const pickup = document.getElementById('pickup').value;
        const delivery = document.getElementById('delivery').value;
        const weight = parseFloat(document.getElementById('weight').value);
        const packageType = document.getElementById('type').value;
        const serviceType = document.getElementById('service').value;
        const email = document.getElementById('email').value;

        // Validation
        if (!pickup || !delivery || !weight || !packageType || !serviceType) {
            showError('Please fill in all fields');
            return;
        }

        if (weight < 0) {
            showError('Weight must be positive');
            return;
        }

        // Calculate distance (mock - in production, use Google Maps API)
        const estimatedDistance = estimateDistance(pickup, delivery);

        // Get pricing details
        const service = pricingConfig.serviceTypes[serviceType];
        const packageTypeInfo = pricingConfig.packageTypes[packageType];

        if (!service || !packageTypeInfo) {
            showError('Invalid service or package type selected');
            return;
        }

        // Calculate costs
        const distanceCost = estimatedDistance * service.perKm;
        const baseFare = service.baseFare;
        const packageSurcharge = packageTypeInfo.surcharge;
        const weightSurcharge = getWeightSurcharge(weight);

        if (weightSurcharge === 'custom') {
            showCustomQuote(pickup, delivery, estimatedDistance, email);
            return;
        }

        // Calculate total (exclude tax for now)
        const subtotal = baseFare + distanceCost + packageSurcharge + weightSurcharge;
        const tax = subtotal * 0.075; // 7.5% VAT
        const total = subtotal + tax;

        // Display result
        displayQuoteResult({
            pickup,
            delivery,
            distance: estimatedDistance,
            serviceType: service.label,
            packageType: packageTypeInfo.label,
            weight,
            baseFare,
            distanceCost,
            packageSurcharge,
            weightSurcharge,
            subtotal,
            tax,
            total,
            email
        });

    } catch (error) {
        showError('An error occurred while calculating the quote');
        console.error('Quote calculation error:', error);
    }
}

function estimateDistance(pickup, delivery) {
    // Mock distance calculation
    // In production, integrate with Google Maps API
    
    // Simple mock based on text similarity
    const sameCity = pickup.toLowerCase().split(',')[0] === delivery.toLowerCase().split(',')[0];
    
    if (sameCity) {
        return Math.random() * 20 + 5; // 5-25 km within city
    } else {
        return Math.random() * 100 + 50; // 50-150 km between cities
    }
}

function getWeightSurcharge(weight) {
    for (let range of pricingConfig.weightSurcharges) {
        if (weight >= range.min && weight <= range.max) {
            return range.surcharge;
        }
    }
    return 'custom';
}

function displayQuoteResult(data) {
    const resultHTML = `
        <h4>✓ Quote Calculated Successfully</h4>
        <div style="margin-top: 1rem;">
            <p><strong>Route:</strong> ${data.pickup} → ${data.delivery}</p>
            <p><strong>Distance:</strong> ~${data.distance.toFixed(1)} km</p>
            <p><strong>Service:</strong> ${data.serviceType}</p>
            <p><strong>Package:</strong> ${data.packageType} (${data.weight} kg)</p>
            
            <div style="margin-top: 1rem; border-top: 1px solid #ddd; padding-top: 1rem;">
                <p>Base Fare: <strong>₦${data.baseFare.toLocaleString()}</strong></p>
                <p>Distance (${data.distance.toFixed(1)} km × ₦${data.distance === 0 ? 0 : (data.distanceCost / data.distance).toFixed(0)}/km): <strong>₦${data.distanceCost.toLocaleString('en-US', {maximumFractionDigits: 0})}</strong></p>
                ${data.packageSurcharge > 0 ? `<p>Package Surcharge: <strong>₦${data.packageSurcharge.toLocaleString()}</strong></p>` : ''}
                ${data.weightSurcharge > 0 ? `<p>Weight Surcharge: <strong>₦${data.weightSurcharge.toLocaleString()}</strong></p>` : ''}
                <p>Subtotal: <strong>₦${data.subtotal.toLocaleString('en-US', {maximumFractionDigits: 0})}</strong></p>
                <p>VAT (7.5%): <strong>₦${data.tax.toLocaleString('en-US', {maximumFractionDigits: 0})}</strong></p>
            </div>
            
            <div style="margin-top: 1rem; padding: 1rem; background-color: #FF6B35; color: white; border-radius: 5px; text-align: center;">
                <p style="font-size: 0.9rem; margin-bottom: 0.5rem;">Total Cost</p>
                <h3 style="margin: 0; color: white;">₦${data.total.toLocaleString('en-US', {maximumFractionDigits: 0})}</h3>
            </div>
            
            <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
                <em>Quote reference sent to ${data.email}</em>
            </p>
        </div>
    `;
    
    quoteResult.innerHTML = resultHTML;
    quoteResult.classList.add('show');
    
    // Scroll to result
    setTimeout(() => {
        quoteResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function showCustomQuote(pickup, delivery, distance, email) {
    const resultHTML = `
        <h4>✓ Custom Quote Needed</h4>
        <div style="margin-top: 1rem;">
            <p>For packages over 20kg, we need to prepare a custom quote.</p>
            <p>Our team will contact you at <strong>${email}</strong> within 24 hours with a detailed quote.</p>
            <button style="margin-top: 1rem; padding: 10px 20px; background-color: #FF6B35; color: white; border: none; border-radius: 5px; cursor: pointer;">Request Custom Quote</button>
        </div>
    `;
    
    quoteResult.innerHTML = resultHTML;
    quoteResult.classList.add('show');
}

function showError(message) {
    const errorHTML = `
        <div style="padding: 1rem; background-color: #fee; color: #c33; border-radius: 5px; border-left: 4px solid #c33;">
            <strong>Error:</strong> ${message}
        </div>
    `;
    
    quoteResult.innerHTML = errorHTML;
    quoteResult.classList.add('show');
}

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}
