import math
import struct
from datetime import datetime
import os
import sys

class CalibradorSteps:
    def __init__(self):
        self.lado_cubo_esperado = 25.0  # mm
        self.altura_cubo = 5.0  # mm
        
    def solicitar_steps_atuais(self):
        print("=== CALIBRADOR DE STEPS/MM ===")
        print("Digite os valores atuais de steps/mm da sua impressora:")
        
        try:
            self.steps_x = float(input("Steps/mm do eixo X: "))
            self.steps_y = float(input("Steps/mm do eixo Y: "))
            self.steps_z = float(input("Steps/mm do eixo Z: "))
            
            print(f"\nValores configurados:")
            print(f"X: {self.steps_x} steps/mm")
            print(f"Y: {self.steps_y} steps/mm")
            print(f"Z: {self.steps_z} steps/mm")
            
        except ValueError:
            print("Erro: Por favor, digite apenas números válidos.")
            return False
        except KeyboardInterrupt:
            print("\nOperação cancelada pelo usuário.")
            return False
        return True
    
    def gerar_stl_cubo(self, tamanho=25.0, altura=5.0):
        """
        Gera um arquivo STL binário de um cubo sólido
        """
        # Definir os 8 vértices do cubo
        vertices = [
            [0.0, 0.0, 0.0],           # 0
            [tamanho, 0.0, 0.0],       # 1
            [tamanho, tamanho, 0.0],   # 2
            [0.0, tamanho, 0.0],       # 3
            [0.0, 0.0, altura],        # 4
            [tamanho, 0.0, altura],    # 5
            [tamanho, tamanho, altura], # 6
            [0.0, tamanho, altura]     # 7
        ]
        
        # Definir as 12 faces triangulares (2 triângulos por face)
        faces = [
            # Bottom face
            [0, 1, 2],
            [0, 2, 3],
            # Top face
            [4, 5, 6],
            [4, 6, 7],
            # Front face
            [0, 4, 5],
            [0, 5, 1],
            # Back face
            [3, 2, 6],
            [3, 6, 7],
            # Right face
            [1, 5, 6],
            [1, 6, 2],
            # Left face
            [0, 3, 7],
            [0, 7, 4]
        ]
        
        return vertices, faces
    
    def calcular_normal(self, v0, v1, v2, vertices):
        """Calcula a normal de uma face usando os 3 vértices"""
        try:
            # Vetores da face
            u = [
                vertices[v1][0] - vertices[v0][0],
                vertices[v1][1] - vertices[v0][1],
                vertices[v1][2] - vertices[v0][2]
            ]
            v = [
                vertices[v2][0] - vertices[v0][0],
                vertices[v2][1] - vertices[v0][1],
                vertices[v2][2] - vertices[v0][2]
            ]
            
            # Produto vetorial u x v
            normal = [
                u[1] * v[2] - u[2] * v[1],
                u[2] * v[0] - u[0] * v[2],
                u[0] * v[1] - u[1] * v[0]
            ]
            
            # Normalizar
            length = math.sqrt(normal[0]**2 + normal[1]**2 + normal[2]**2)
            if length > 0:
                normal = [n / length for n in normal]
            
            return normal
        except Exception as e:
            print(f"Erro ao calcular normal: {e}")
            return [0.0, 0.0, 1.0]  # Normal padrão
    
    def salvar_stl(self, vertices, faces, filename="cubo_calibracao.stl"):
        """Salva o modelo 3D em formato STL binário"""
        try:
            with open(filename, 'wb') as f:
                # Header (80 bytes)
                header_text = f"Cubo calibracao {datetime.now().strftime('%Y-%m-%d')}"
                header = header_text.ljust(80, '\0')[:80]
                f.write(header.encode('ascii', 'ignore'))
                
                # Número de triângulos (4 bytes, little endian)
                num_triangles = len(faces)
                f.write(struct.pack('<I', num_triangles))
                
                # Escrever cada triângulo
                for face in faces:
                    v0, v1, v2 = face
                    
                    # Calcular normal
                    normal = self.calcular_normal(v0, v1, v2, vertices)
                    
                    # Escrever normal (3 floats)
                    for component in normal:
                        f.write(struct.pack('<f', component))
                    
                    # Escrever vértices
                    for vertex_idx in [v0, v1, v2]:
                        vertex = vertices[vertex_idx]
                        for component in vertex:
                            f.write(struct.pack('<f', component))
                    
                    # Attribute byte count (2 bytes, zero)
                    f.write(struct.pack('<H', 0))
                
            # Verificar se o arquivo foi criado corretamente
            file_size = os.path.getsize(filename)
            print(f"✓ Arquivo STL salvo como: {filename}")
            print(f"✓ Tamanho do arquivo: {file_size} bytes")
            print(f"✓ Triângulos gerados: {len(faces)}")
            print(f"✓ Dimensões do cubo: {self.lado_cubo_esperado}mm × {self.lado_cubo_esperado}mm × {self.altura_cubo}mm")
            return True
            
        except Exception as e:
            print(f"❌ Erro ao salvar arquivo STL: {e}")
            return False
    
    def calcular_novos_steps(self, medida_real, eixo):
        """Calcula os novos steps/mm baseado na medida real"""
        try:
            if eixo == 'x':
                steps_atuais = self.steps_x
                medida_esperada = self.lado_cubo_esperado
            elif eixo == 'y':
                steps_atuais = self.steps_y
                medida_esperada = self.lado_cubo_esperado
            else:  # eixo z
                steps_atuais = self.steps_z
                medida_esperada = self.altura_cubo
            
            # Verificar se a medida real é válida
            if medida_real <= 0:
                print(f"❌ Erro: Medida real do eixo {eixo.upper()} deve ser maior que zero")
                return steps_atuais
            
            # Fórmula: novos_steps = steps_atuais * (medida_esperada / medida_real)
            novos_steps = steps_atuais * (medida_esperada / medida_real)
            
            return round(novos_steps, 3)
        except Exception as e:
            print(f"❌ Erro ao calcular novos steps para {eixo}: {e}")
            return self.steps_x if eixo == 'x' else self.steps_y if eixo == 'y' else self.steps_z
    
    def solicitar_medidas_reais(self):
        print("\n=== MEDIÇÃO DO CUBO IMPRESSO ===")
        print("Meça cuidadosamente o cubo impresso com um paquímetro:")
        print("Dica: Meça em vários pontos e use a média")
        
        try:
            print(f"\nMedidas do cubo (X e Y):")
            medida_x = float(input("Medida real do lado X (mm): "))
            medida_y = float(input("Medida real do lado Y (mm): "))
            
            print(f"\nMedida da altura (Z):")
            medida_z = float(input("Medida real da altura Z (mm): "))
            
            # Validar medidas
            if medida_x <= 0 or medida_y <= 0 or medida_z <= 0:
                print("❌ Erro: Todas as medidas devem ser maiores que zero")
                return None, None, None
                
            return medida_x, medida_y, medida_z
            
        except ValueError:
            print("❌ Erro: Por favor, digite apenas números válidos.")
            return None, None, None
        except KeyboardInterrupt:
            print("\nOperação cancelada pelo usuário.")
            return None, None, None
        except Exception as e:
            print(f"❌ Erro inesperado: {e}")
            return None, None, None
    
    def mostrar_instrucoes_cura(self):
        """Mostra instruções para configuração no Ultimaker Cura"""
        print("\n" + "="*60)
        print("INSTRUÇÕES PARA ULTIMAKER CURA")
        print("="*60)
        print("1. Abra o arquivo 'cubo_calibracao.stl' no Ultimaker Cura")
        print("2. Configure as seguintes recomendações:")
        print("   - Qualidade:")
        print("     * Altura da camada: 0.2mm")
        print("     * Espessura da parede: 1.2mm (3 linhas com bico 0.4mm)")
        print("     * Topo/Fundo: 4 camadas")
        print("   - Preenchimento: 20% (padrão)")
        print("   - Velocidade: 50 mm/s para melhor precisão")
        print("   - Retração: Configure conforme seu filamento")
        print("3. IMPORTANTE: Use bico 0.4mm e filamento de boa qualidade")
        print("4. Não aplique scaling - use o tamanho original do cubo")
        print("5. Imprima em PLA para melhor precisão dimensional")
        print("="*60)
    
    def mostrar_resultados(self, medida_x, medida_y, medida_z):
        """Mostra os resultados da calibração"""
        try:
            print("\n" + "="*50)
            print("RESULTADOS DA CALIBRAÇÃO")
            print("="*50)
            
            # Calcular novos steps
            novos_steps_x = self.calcular_novos_steps(medida_x, 'x')
            novos_steps_y = self.calcular_novos_steps(medida_y, 'y')
            novos_steps_z = self.calcular_novos_steps(medida_z, 'z')
            
            # Mostrar comparação
            print(f"\nCOMPARAÇÃO DE MEDIDAS:")
            print(f"Eixo | Esperado | Real    | Diferença")
            print(f"-----|----------|---------|----------")
            print(f"X    | {self.lado_cubo_esperado}mm   | {medida_x:.2f}mm | {medida_x-self.lado_cubo_esperado:+.2f}mm")
            print(f"Y    | {self.lado_cubo_esperado}mm   | {medida_y:.2f}mm | {medida_y-self.lado_cubo_esperado:+.2f}mm")
            print(f"Z    | {self.altura_cubo}mm    | {medida_z:.2f}mm | {medida_z-self.altura_cubo:+.2f}mm")
            
            # Mostrar valores antigos e novos
            print(f"\nAJUSTES DE STEPS/MM:")
            print(f"Eixo | Atual    | Novo     | Variação")
            print(f"-----|----------|----------|----------")
            print(f"X    | {self.steps_x:.3f} | {novos_steps_x:.3f} | {((novos_steps_x/self.steps_x)-1)*100:+.1f}%")
            print(f"Y    | {self.steps_y:.3f} | {novos_steps_y:.3f} | {((novos_steps_y/self.steps_y)-1)*100:+.1f}%")
            print(f"Z    | {self.steps_z:.3f} | {novos_steps_z:.3f} | {((novos_steps_z/self.steps_z)-1)*100:+.1f}%")
            
            print(f"\nINSTRUÇÕES FINAIS:")
            print(f"1. Configure os novos valores de steps/mm na sua impressora")
            print(f"2. Salve as configurações (M500 no Marlin)")
            print(f"3. Para maior precisão, repita o processo")
            print(f"4. Comandos G-code para configurar:")
            print(f"   M92 X{novos_steps_x:.3f} Y{novos_steps_y:.3f} Z{novos_steps_z:.3f}")
            print(f"   M500 ; Salvar configurações")
            
            # Aguardar entrada do usuário antes de fechar
            input("\nPressione Enter para sair...")
            
            return novos_steps_x, novos_steps_y, novos_steps_z
        except Exception as e:
            print(f"❌ Erro ao mostrar resultados: {e}")
            input("\nPressione Enter para sair...")
            return self.steps_x, self.steps_y, self.steps_z

def main():
    try:
        calibrador = CalibradorSteps()
        
        # Solicitar steps atuais
        if not calibrador.solicitar_steps_atuais():
            input("\nPressione Enter para sair...")
            return
        
        # Gerar e salvar STL
        print("\nGerando arquivo STL do cubo de calibração...")
        vertices, faces = calibrador.gerar_stl_cubo()
        
        if not calibrador.salvar_stl(vertices, faces):
            print("❌ Erro crítico: Não foi possível gerar o arquivo STL")
            input("\nPressione Enter para sair...")
            return
        
        # Mostrar instruções para o Cura
        calibrador.mostrar_instrucoes_cura()
        
        # Instruções gerais
        print("\n" + "="*50)
        print("INSTRUÇÕES GERAIS:")
        print("="*50)
        print("1. Imprima o cubo no Ultimaker Cura")
        print("2. Use bico 0.4mm e camada 0.2mm")
        print("3. Aguarde a impressão completar e esfriar")
        print("4. Meça com paquímetro em diferentes pontos")
        print("5. Use a média das medidas para maior precisão")
        print("="*50)
        
        input("\nPressione Enter quando terminar a impressão e medição...")
        
        # Solicitar medidas reais
        medida_x, medida_y, medida_z = calibrador.solicitar_medidas_reais()
        
        if medida_x is not None and medida_y is not None and medida_z is not None:
            # Mostrar resultados
            calibrador.mostrar_resultados(medida_x, medida_y, medida_z)
        else:
            print("❌ Não foi possível obter medidas válidas.")
            input("\nPressione Enter para sair...")
        
        print("\n✅ Calibração concluída!")
        
    except KeyboardInterrupt:
        print("\n\n❌ Programa interrompido pelo usuário.")
    except Exception as e:
        print(f"\n\n❌ Erro inesperado: {e}")
        print("Por favor, reinicie o programa e tente novamente.")
        input("\nPressione Enter para sair...")

if __name__ == "__main__":
    # Opção para testar apenas a geração do STL
    if len(sys.argv) > 1 and sys.argv[1] == 'teste':
        try:
            print("=== TESTE DE GERAÇÃO STL ===")
            calibrador = CalibradorSteps()
            vertices, faces = calibrador.gerar_stl_cubo()
            success = calibrador.salvar_stl(vertices, faces, "teste_cubo.stl")
            
            if success:
                print("✅ Arquivo STL gerado com sucesso!")
                print("✅ Tente abrir no Ultimaker Cura")
            else:
                print("❌ Falha na geração do STL")
            input("\nPressione Enter para sair...")
        except Exception as e:
            print(f"❌ Erro no teste: {e}")
            input("\nPressione Enter para sair...")
    else:
        main()