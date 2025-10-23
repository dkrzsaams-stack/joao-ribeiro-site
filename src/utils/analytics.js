// Utilitário para tracking de métricas do site

class Analytics {
  constructor() {
    this.baseUrl = '/api/admin/metrics'
    this.sessionId = this.generateSessionId()
    this.hasTrackedVisitor = false
    this.init()
  }

  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }

  init() {
    // Rastrear visualização da página quando o utilitário é inicializado
    this.trackPageView()
    
    // Rastrear visitante único (apenas uma vez por sessão)
    if (!this.hasTrackedVisitor) {
      this.trackUniqueVisitor()
      this.hasTrackedVisitor = true
    }

    // Rastrear tempo na página
    this.startTime = Date.now()
    window.addEventListener('beforeunload', () => {
      this.trackTimeOnPage()
    })
  }

  async sendMetric(type, data = {}) {
    try {
      const response = await fetch(`${this.baseUrl}/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type,
          session_id: this.sessionId,
          timestamp: new Date().toISOString(),
          ...data
        })
      })

      if (!response.ok) {
        console.warn('Erro ao enviar métrica:', response.statusText)
      }
    } catch (error) {
      console.warn('Erro ao enviar métrica:', error)
    }
  }

  trackPageView() {
    this.sendMetric('page_view', {
      url: window.location.href,
      referrer: document.referrer,
      user_agent: navigator.userAgent
    })
  }

  trackUniqueVisitor() {
    // Verificar se já foi rastreado hoje usando localStorage
    const today = new Date().toDateString()
    const lastVisit = localStorage.getItem('analytics_last_visit')
    
    if (lastVisit !== today) {
      this.sendMetric('unique_visitor', {
        url: window.location.href,
        user_agent: navigator.userAgent
      })
      localStorage.setItem('analytics_last_visit', today)
    }
  }

  trackBudgetRequest(budgetData) {
    this.sendMetric('budget_request', {
      client_email: budgetData.client_email,
      state: budgetData.state,
      pattern: budgetData.pattern,
      area: budgetData.area,
      total_cost: budgetData.total_cost,
      project_cost: budgetData.project_cost,
      calculation_mode: budgetData.calculation_mode
    })
  }

  trackSectionView(sectionName) {
    this.sendMetric('section_view', {
      section: sectionName,
      url: window.location.href
    })
  }

  trackButtonClick(buttonName, context = '') {
    this.sendMetric('button_click', {
      button: buttonName,
      context,
      url: window.location.href
    })
  }

  trackFormInteraction(formName, action) {
    this.sendMetric('form_interaction', {
      form: formName,
      action, // 'start', 'complete', 'abandon'
      url: window.location.href
    })
  }

  trackTimeOnPage() {
    if (this.startTime) {
      const timeSpent = Math.round((Date.now() - this.startTime) / 1000) // em segundos
      this.sendMetric('time_on_page', {
        time_spent: timeSpent,
        url: window.location.href
      })
    }
  }

  trackError(error, context = '') {
    this.sendMetric('error', {
      error_message: error.message,
      error_stack: error.stack,
      context,
      url: window.location.href
    })
  }

  // Método para rastrear eventos customizados
  trackCustomEvent(eventName, data = {}) {
    this.sendMetric('custom_event', {
      event_name: eventName,
      ...data
    })
  }
}

// Criar instância global
const analytics = new Analytics()

// Exportar para uso em componentes
export default analytics

// Também disponibilizar globalmente para uso em HTML
if (typeof window !== 'undefined') {
  window.analytics = analytics
}

