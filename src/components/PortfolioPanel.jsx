import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { 
  FolderPlus, 
  Upload, 
  Edit, 
  Trash2, 
  Image as ImageIcon, 
  Plus,
  X,
  Move
} from 'lucide-react';

const PortfolioPanel = () => {
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estados para modais
  const [isFolderDialogOpen, setIsFolderDialogOpen] = useState(false);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState(null);
  const [editingImage, setEditingImage] = useState(null);
  
  // Estados para formulários
  const [folderForm, setFolderForm] = useState({ name: '', description: '' });
  const [imageForm, setImageForm] = useState({ title: '', description: '' });
  const [selectedFiles, setSelectedFiles] = useState([]);
  
  const { toast } = useToast();

  useEffect(() => {
    fetchFolders();
  }, []);

  useEffect(() => {
    if (selectedFolder) {
      fetchImages(selectedFolder.id);
    }
  }, [selectedFolder]);

  const fetchFolders = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch('http://localhost:5000/api/admin/portfolio/folders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Falha ao carregar pastas');
      }
      const data = await response.json();
      setFolders(data);
      if (data.length > 0 && !selectedFolder) {
        setSelectedFolder(data[0]);
      }
    } catch (err) {
      setError(err.message);
      toast({
        title: "Erro",
        description: `Erro ao carregar pastas: ${err.message}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchImages = async (folderId) => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`http://localhost:5000/api/admin/portfolio/folders/${folderId}/images`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Falha ao carregar imagens');
      }
      const data = await response.json();
      setImages(data);
    } catch (err) {
      setError(err.message);
      toast({
        title: "Erro",
        description: `Erro ao carregar imagens: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const handleCreateFolder = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch('http://localhost:5000/api/admin/portfolio/folders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(folderForm)
      });
      if (!response.ok) {
        throw new Error('Falha ao criar pasta');
      }
      toast({
        title: "Sucesso",
        description: "Pasta criada com sucesso!",
      });
      setFolderForm({ name: '', description: '' });
      setIsFolderDialogOpen(false);
      fetchFolders();
    } catch (err) {
      toast({
        title: "Erro",
        description: `Erro ao criar pasta: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const handleUpdateFolder = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`http://localhost:5000/api/admin/portfolio/folders/${editingFolder.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(folderForm)
      });
      if (!response.ok) {
        throw new Error('Falha ao atualizar pasta');
      }
      toast({
        title: "Sucesso",
        description: "Pasta atualizada com sucesso!",
      });
      setFolderForm({ name: '', description: '' });
      setEditingFolder(null);
      setIsFolderDialogOpen(false);
      fetchFolders();
    } catch (err) {
      toast({
        title: "Erro",
        description: `Erro ao atualizar pasta: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const handleDeleteFolder = async (folderId) => {
    if (!confirm('Tem certeza que deseja deletar esta pasta? Todas as imagens serão removidas.')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`http://localhost:5000/api/admin/portfolio/folders/${folderId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Falha ao deletar pasta');
      }
      toast({
        title: "Sucesso",
        description: "Pasta deletada com sucesso!",
      });
      fetchFolders();
      if (selectedFolder && selectedFolder.id === folderId) {
        setSelectedFolder(null);
        setImages([]);
      }
    } catch (err) {
      toast({
        title: "Erro",
        description: `Erro ao deletar pasta: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const handleUploadImages = async () => {
    if (!selectedFolder || selectedFiles.length === 0) {
      toast({
        title: "Erro",
        description: "Selecione uma pasta e pelo menos uma imagem.",
        variant: "destructive",
      });
      return;
    }

    try {
      const token = localStorage.getItem('admin_token');
      const formData = new FormData();
      
      selectedFiles.forEach(file => {
        formData.append('files', file);
      });

      const response = await fetch(`http://localhost:5000/api/admin/portfolio/folders/${selectedFolder.id}/images`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      if (!response.ok) {
        throw new Error('Falha ao fazer upload das imagens');
      }
      
      toast({
        title: "Sucesso",
        description: `${selectedFiles.length} imagens enviadas com sucesso!`,
      });
      
      setSelectedFiles([]);
      setIsImageDialogOpen(false);
      fetchImages(selectedFolder.id);
    } catch (err) {
      toast({
        title: "Erro",
        description: `Erro ao fazer upload: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!confirm('Tem certeza que deseja deletar esta imagem?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`http://localhost:5000/api/admin/portfolio/images/${imageId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Falha ao deletar imagem');
      }
      toast({
        title: "Sucesso",
        description: "Imagem deletada com sucesso!",
      });
      fetchImages(selectedFolder.id);
    } catch (err) {
      toast({
        title: "Erro",
        description: `Erro ao deletar imagem: ${err.message}`,
        variant: "destructive",
      });
    }
  };

  const openFolderDialog = (folder = null) => {
    if (folder) {
      setEditingFolder(folder);
      setFolderForm({ name: folder.name, description: folder.description || '' });
    } else {
      setEditingFolder(null);
      setFolderForm({ name: '', description: '' });
    }
    setIsFolderDialogOpen(true);
  };

  const openImageDialog = () => {
    setSelectedFiles([]);
    setIsImageDialogOpen(true);
  };

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
  };

  return (
    <div className="space-y-6">
      {/* Header com ações */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gerenciamento de Portfólio</h2>
          <p className="text-gray-600">Organize suas pastas e imagens do portfólio</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => openFolderDialog()}>
            <FolderPlus className="w-4 h-4 mr-2" />
            Nova Pasta
          </Button>
          <Button onClick={openImageDialog} disabled={!selectedFolder}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Imagens
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Lista de Pastas */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Pastas</CardTitle>
            <CardDescription>Selecione uma pasta para gerenciar</CardDescription>
          </CardHeader>
          <CardContent>
            {loading && <p>Carregando pastas...</p>}
            {error && <p className="text-red-500">Erro: {error}</p>}
            <div className="space-y-2">
              {folders.map((folder) => (
                <div
                  key={folder.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedFolder?.id === folder.id 
                      ? 'bg-blue-50 border-blue-200' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedFolder(folder)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium">{folder.name}</h4>
                      {folder.description && (
                        <p className="text-sm text-gray-600 mt-1">{folder.description}</p>
                      )}
                    </div>
                    <div className="flex gap-1 ml-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          openFolderDialog(folder);
                        }}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteFolder(folder.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              {folders.length === 0 && !loading && (
                <p className="text-gray-500 text-center py-4">Nenhuma pasta encontrada</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Grid de Imagens */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>
              {selectedFolder ? `Imagens - ${selectedFolder.name}` : 'Selecione uma pasta'}
            </CardTitle>
            <CardDescription>
              {selectedFolder 
                ? `${images.length} imagem(ns) nesta pasta`
                : 'Escolha uma pasta para visualizar as imagens'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedFolder ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image) => (
                  <div key={image.id} className="relative group">
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={`http://localhost:5000/api/admin/portfolio/images/${image.filename}`}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleDeleteImage(image.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm font-medium truncate">{image.title}</p>
                      {image.description && (
                        <p className="text-xs text-gray-600 truncate">{image.description}</p>
                      )}
                    </div>
                  </div>
                ))}
                {images.length === 0 && (
                  <div className="col-span-full text-center py-8">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Nenhuma imagem nesta pasta</p>
                    <Button className="mt-2" onClick={openImageDialog}>
                      <Upload className="w-4 h-4 mr-2" />
                      Adicionar Imagens
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <FolderPlus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Selecione uma pasta para visualizar as imagens</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dialog para Criar/Editar Pasta */}
      <Dialog open={isFolderDialogOpen} onOpenChange={setIsFolderDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingFolder ? 'Editar Pasta' : 'Nova Pasta'}</DialogTitle>
            <DialogDescription>
              {editingFolder ? 'Edite as informações da pasta.' : 'Crie uma nova pasta para organizar suas imagens.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="folder-name" className="text-right">Nome</Label>
              <Input
                id="folder-name"
                value={folderForm.name}
                onChange={(e) => setFolderForm(prev => ({ ...prev, name: e.target.value }))}
                className="col-span-3"
                placeholder="Nome da pasta"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="folder-description" className="text-right">Descrição</Label>
              <Textarea
                id="folder-description"
                value={folderForm.description}
                onChange={(e) => setFolderForm(prev => ({ ...prev, description: e.target.value }))}
                className="col-span-3"
                placeholder="Descrição da pasta (opcional)"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFolderDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={editingFolder ? handleUpdateFolder : handleCreateFolder}>
              {editingFolder ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para Upload de Imagens */}
      <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload de Imagens</DialogTitle>
            <DialogDescription>
              Selecione as imagens para adicionar à pasta "{selectedFolder?.name}".
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <Label htmlFor="image-files">Selecionar Imagens</Label>
              <Input
                id="image-files"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="mt-1"
              />
              <p className="text-sm text-gray-600 mt-1">
                Formatos aceitos: PNG, JPG, JPEG, GIF, WebP
              </p>
            </div>
            {selectedFiles.length > 0 && (
              <div>
                <Label>Arquivos Selecionados ({selectedFiles.length})</Label>
                <div className="mt-2 space-y-1">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm">{file.name}</span>
                      <Badge variant="secondary">{(file.size / 1024 / 1024).toFixed(2)} MB</Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImageDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUploadImages} disabled={selectedFiles.length === 0}>
              Upload {selectedFiles.length > 0 && `(${selectedFiles.length})`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PortfolioPanel;

