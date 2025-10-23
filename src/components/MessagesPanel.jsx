import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const MessagesPanel = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filterStatus, setFilterStatus] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);

    const fetchMessages = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('admin_token');
            const statusQuery = filterStatus !== "all" ? `&status=${filterStatus}` : "";
            const response = await fetch(`http://localhost:5000/api/admin/messages?page=${page}${statusQuery}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Falha ao carregar mensagens');
            }
            const data = await response.json();
            setMessages(data.messages);
            setTotalPages(data.total_pages);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, [page, filterStatus]);

    const handleStatusChange = async (messageId, newStatus) => {
        try {
            const token = localStorage.getItem('admin_token');
            const response = await fetch(`http://localhost:5000/api/admin/messages/${messageId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });
            if (!response.ok) {
                throw new Error('Falha ao atualizar status');
            }
            fetchMessages(); // Recarrega as mensagens após a atualização
            if (selectedMessage && selectedMessage.id === messageId) {
                setSelectedMessage(prev => ({ ...prev, status: newStatus }));
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const openMessageDialog = (message) => {
        setSelectedMessage(message);
        setIsMessageDialogOpen(true);
        if (message.status === 'novo') {
            handleStatusChange(message.id, 'lido');
        }
    };

    const closeMessageDialog = () => {
        setIsMessageDialogOpen(false);
        setSelectedMessage(null);
    };

    const filteredMessages = messages.filter(msg =>
        msg.client_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.pattern.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadgeVariant = (status) => {
        switch (status) {
            case 'novo': return 'destructive';
            case 'lido': return 'secondary';
            case 'em_andamento': return 'default';
            case 'finalizado': return 'success'; // Adicionar classe 'success' no CSS para verde
            default: return 'outline';
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Caixa de Mensagens</CardTitle>
                <CardDescription>Gerencie os orçamentos solicitados pelos clientes.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between mb-4">
                    <Input
                        placeholder="Buscar por e-mail, estado ou padrão..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="max-w-sm"
                    />
                    <Select onValueChange={setFilterStatus} defaultValue="all">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filtrar por Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos</SelectItem>
                            <SelectItem value="novo">Novo</SelectItem>
                            <SelectItem value="lido">Lido</SelectItem>
                            <SelectItem value="em_andamento">Em Andamento</SelectItem>
                            <SelectItem value="finalizado">Finalizado</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {loading && <p>Carregando mensagens...</p>}
                {error && <p className="text-red-500">Erro: {error}</p>}
                {!loading && !error && filteredMessages.length === 0 && <p>Nenhuma mensagem encontrada.</p>}
                {!loading && !error && filteredMessages.length > 0 && (
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>E-mail</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Padrão</TableHead>
                                    <TableHead>Área (m²)</TableHead>
                                    <TableHead>Custo Total</TableHead>
                                    <TableHead>Custo Projeto</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Data</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredMessages.map((message) => (
                                    <TableRow key={message.id} className={message.status === 'novo' ? 'bg-blue-50' : ''}>
                                        <TableCell>{message.client_email}</TableCell>
                                        <TableCell>{message.state}</TableCell>
                                        <TableCell>{message.pattern}</TableCell>
                                        <TableCell>{message.area.toFixed(2)}</TableCell>
                                        <TableCell>R$ {message.total_cost.toFixed(2)}</TableCell>
                                        <TableCell>R$ {message.project_cost.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusBadgeVariant(message.status)}>{message.status.replace('_', ' ').toUpperCase()}</Badge>
                                        </TableCell>
                                        <TableCell>{new Date(message.created_at).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            <Button variant="outline" size="sm" onClick={() => openMessageDialog(message)}>Ver Detalhes</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
                <div className="flex items-center justify-end space-x-2 py-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                        disabled={page === 1}
                    >
                        Anterior
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={page === totalPages}
                    >
                        Próximo
                    </Button>
                </div>
            </CardContent>

            {/* Dialog de Detalhes da Mensagem */}
            <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Detalhes do Orçamento</DialogTitle>
                        <DialogDescription>Informações completas sobre a solicitação de orçamento.</DialogDescription>
                    </DialogHeader>
                    {selectedMessage && (
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="client_email" className="text-right">E-mail Cliente:</Label>
                                <Input id="client_email" value={selectedMessage.client_email} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="state" className="text-right">Estado:</Label>
                                <Input id="state" value={selectedMessage.state} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="pattern" className="text-right">Padrão:</Label>
                                <Input id="pattern" value={selectedMessage.pattern} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="area" className="text-right">Área (m²):</Label>
                                <Input id="area" value={selectedMessage.area.toFixed(2)} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="total_cost" className="text-right">Custo Total:</Label>
                                <Input id="total_cost" value={`R$ ${selectedMessage.total_cost.toFixed(2)}`} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="project_cost" className="text-right">Custo Projeto:</Label>
                                <Input id="project_cost" value={`R$ ${selectedMessage.project_cost.toFixed(2)}`} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="mode" className="text-right">Modo Cálculo:</Label>
                                <Input id="mode" value={selectedMessage.calculation_mode === 'total' ? 'Área Total' : 'Por Ambientes'} readOnly className="col-span-3" />
                            </div>
                            {selectedMessage.rooms_data && (
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="rooms_data" className="text-right">Dados Ambientes:</Label>
                                    <Input id="rooms_data" value={selectedMessage.rooms_data} readOnly className="col-span-3" />
                                </div>
                            )}
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="created_at" className="text-right">Data:</Label>
                                <Input id="created_at" value={new Date(selectedMessage.created_at).toLocaleString()} readOnly className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="status" className="text-right">Status:</Label>
                                <Select onValueChange={(newStatus) => handleStatusChange(selectedMessage.id, newStatus)} value={selectedMessage.status}>
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Atualizar Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="novo">Novo</SelectItem>
                                        <SelectItem value="lido">Lido</SelectItem>
                                        <SelectItem value="em_andamento">Em Andamento</SelectItem>
                                        <SelectItem value="finalizado">Finalizado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button onClick={closeMessageDialog}>Fechar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Card>
    );
};

export default MessagesPanel;


