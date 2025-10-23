import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const SettingsPanel = () => {
    const [recipientEmail, setRecipientEmail] = useState('');
    const [smtpConfig, setSmtpConfig] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { toast } = useToast();

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('admin_token');
            const response = await fetch('http://localhost:5000/api/admin/settings/email', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Falha ao carregar configurações de e-mail');
            }
            const data = await response.json();
            setRecipientEmail(data.recipient_email || '');
            setSmtpConfig(data.smtp_config || '');
        } catch (err) {
            setError(err.message);
            toast({
                title: "Erro",
                description: `Erro ao carregar configurações: ${err.message}`,
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSaveSettings = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('admin_token');
            const response = await fetch('http://localhost:5000/api/admin/settings/email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ recipient_email: recipientEmail, smtp_config: smtpConfig })
            });
            if (!response.ok) {
                throw new Error('Falha ao salvar configurações de e-mail');
            }
            toast({
                title: "Sucesso",
                description: "Configurações de e-mail salvas com sucesso!",
            });
        } catch (err) {
            setError(err.message);
            toast({
                title: "Erro",
                description: `Erro ao salvar configurações: ${err.message}`,
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Configurações de E-mail</CardTitle>
                <CardDescription>Gerencie o e-mail de recebimento de orçamentos e configurações SMTP.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="recipientEmail">E-mail de Recebimento de Orçamentos</Label>
                    <Input
                        id="recipientEmail"
                        type="email"
                        placeholder="seuemail@exemplo.com"
                        value={recipientEmail}
                        onChange={(e) => setRecipientEmail(e.target.value)}
                        disabled={loading}
                    />
                    <p className="text-sm text-muted-foreground mt-1">Este é o e-mail para onde as solicitações de orçamento serão enviadas.</p>
                </div>
                <div>
                    <Label htmlFor="smtpConfig">Configurações SMTP (JSON)</Label>
                    <Textarea
                        id="smtpConfig"
                        placeholder="{\"host\": \"smtp.exemplo.com\", \"port\": 587, \"user\": \"usuario\", \"password\": \"senha\"}"
                        value={smtpConfig}
                        onChange={(e) => setSmtpConfig(e.target.value)}
                        rows={5}
                        disabled={loading}
                    />
                    <p className="text-sm text-muted-foreground mt-1">Configurações avançadas para o servidor SMTP. Use formato JSON.</p>
                </div>
                {error && <p className="text-red-500">Erro: {error}</p>}
            </CardContent>
            <CardFooter>
                <Button onClick={handleSaveSettings} disabled={loading}>
                    {loading ? 'Salvando...' : 'Salvar Configurações'}
                </Button>
            </CardFooter>
        </Card>
    );
};

export default SettingsPanel;


