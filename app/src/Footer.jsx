import React from "react"
import { Link } from "react-router-dom"
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
class Footer extends React.Component {
    componentDidMount() {
        const backToTop = document.querySelector('.back-to-top');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    render() {
        return (
            <div>
                {/* Footer */}
                <footer className="text-center py-3 bg-light mt-auto">
                    <p className="mb-0">© <strong>Paycademy</strong>. All Rights Reserved</p>
                </footer>
                {/* Back to Top */}
                <a href="#" className="back-to-top" aria-label="Back to top">
                    <i className="fas fa-arrow-up" />
                </a>
            </div>
        )
    }
}

export default Footer